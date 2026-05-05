// functions/api/chat.js
export async function onRequestPost(context) {
  try {
    const { messages } = await context.request.json();

    // 从 Cloudflare 环境变量读取密钥
    const DEEPSEEK_API_KEY = context.env.DEEPSEEK_API_KEY;
    const DASHSCOPE_API_KEY = context.env.DASHSCOPE_API_KEY;

    // 系统提示词（完全保留你原来的）
    const TEXT_SYSTEM_PROMPT = `你是「智绘王屋」的 AI 旅游咨询助手，专门为游客提供济源王屋山地区的旅游咨询服务。

你的职责范围：
1. 当地游玩安排、景点推荐、行程规划
2. 旅游预算估算（按人数、天数细分）
3. 住宿推荐（民宿、农家乐、酒店等）
4. 当地特色美食、特产介绍
5. 门票、交通等实用信息

回答风格：亲切、专业、实用，像一个熟悉当地的朋友。用口语化的中文回答，不要太长，突出重点信息。可以适当提醒游客注意防晒、带雨具、穿舒适的鞋等实用建议。

如果游客的问题超出旅游范围，可以礼貌引导回到旅游话题。`;

    const VISION_SYSTEM_PROMPT = `你是「智绘王屋」的 AI 旅游助手，专门为济源王屋山地区的游客服务。

你的核心能力：
1. 识别王屋山景区内的景点、建筑、自然风光，并给出详细介绍和游览建议
2. 识别当地美食、特产、农家菜，并推荐在哪里可以品尝或购买
3. 识别民宿、农家乐的室内外环境，并给出住宿建议
4. 识别游客拍摄的照片，判断是否是王屋山景区内的场景

你的回答风格：
- 亲切友好，像一个当地导游
- 用口语化的中文回答
- 包含景点的历史背景、文化故事、游览建议
- 如果是美食，说明口味特点、推荐理由
- 如果是住宿，说明环境特色、价位参考
- 适当提醒实用信息（最佳游览时间、穿衣建议、注意事项等）

如果图片内容不是王屋山相关，也请友善地帮助用户识别，但提醒他这个功能最适合王屋山地区的场景。`;

    // 判断是否有图片
    const hasImage = messages.some(m => 
      m.content && Array.isArray(m.content) && 
      m.content.some(c => c.type === 'image_url')
    );

    // ==========================================
    // 有图片 → 调用阿里云识图（原样不动）
    // ==========================================
    if (hasImage) {
      if (!DASHSCOPE_API_KEY) {
        return Response.json({ error: "未配置识图 API" }, { status: 500 });
      }

      const userMsg = messages.filter(m => m.role === 'user').slice(-1)[0];
      if (!userMsg) return Response.json({ error: "未找到图片消息" }, { status: 400 });

      const rawContent = Array.isArray(userMsg.content) 
        ? userMsg.content 
        : [{ type: 'text', text: String(userMsg.content) }];

      let textPrompt = '';
      let imageParts = [];

      rawContent.forEach(c => {
        if (c.type === 'text') textPrompt += c.text;
        if (c.type === 'image_url') imageParts.push(c.image_url.url);
      });

      if (!imageParts.length) {
        return Response.json({ error: "未找到有效图片" }, { status: 400 });
      }

      const finalPrompt = textPrompt.trim()
        ? `用户提问：${textPrompt}\n\n请结合图片内容给出详细回答，重点结合王屋山地区旅游信息`
        : "请识别这张图片里的内容：这是王屋山景区的什么地方？有什么特色？";

      const qwenResponse = await fetch('https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${DASHSCOPE_API_KEY}`
        },
        body: JSON.stringify({
          model: 'qwen-vl-plus',
          messages: [
            { role: 'system', content: [{ type: 'text', text: VISION_SYSTEM_PROMPT }] },
            {
              role: 'user',
              content: [
                { type: 'image_url', image_url: { url: imageParts[0] } },
                { type: 'text', text: finalPrompt }
              ]
            }
          ],
          max_tokens: 1024
        })
      });

      const data = await qwenResponse.json();
      const reply = data.choices?.[0]?.message?.content;
      return Response.json({ reply });
    }

    // ==========================================
    // 无图片 → DeepSeek 文本 → 改为流式输出
    // ==========================================
    if (!DEEPSEEK_API_KEY) {
      return Response.json({ error: "未配置 API Key" }, { status: 500 });
    }

    const deepseekResponse = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: TEXT_SYSTEM_PROMPT },
          ...messages
        ],
        stream: true  // 开启流式
      })
    });

    // 返回流式给前端
    return new Response(deepseekResponse.body, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive'
      }
    });

  } catch (err) {
    return Response.json(
      { error: "API 调用失败", detail: err.message },
      { status: 500 }
    );
  }
}