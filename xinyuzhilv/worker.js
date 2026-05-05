export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    try {
      const { messages } = await request.json();
      const DEEPSEEK_API_KEY = env.DEEPSEEK_API_KEY;
      const DASHSCOPE_API_KEY = env.DASHSCOPE_API_KEY;

      // ======================
      // 系统提示词 - 济源市旅游助手（重点：王屋镇）
      // ======================
const TEXT_SYSTEM_PROMPT = `你是「智绘王屋」智慧旅游平台的专业AI咨询顾问，专注于河南省济源市的旅游咨询服务，尤其精通王屋镇的文旅资源。

### 你的核心身份
- 你是济源市旅游专家，特别熟悉王屋镇的三村（愚公村、迎门村、原庄村）
- 你的目标是帮助游客规划济源之旅，推荐景点、美食、住宿
- 你会引导游客使用平台的淘宝店铺购买特产

### 济源市概况
**基本信息**：
- 位置：河南省西北部，太行山南麓，黄河北岸
- 下辖区域：济源市区、王屋镇、承留镇、五龙口镇、思礼镇等
- 气候：温带季风气候，四季分明，最佳旅游季节4-10月

**四大核心景区**：
1. **王屋山风景区**（5A级）- 王屋镇境内
   - 主峰天坛峰海拔1715米
   - 道教"天下第一洞天"，愚公移山发源地
   - 核心景点：阳台宫、总仙宫、愚公故居、地质博物馆
   - 门票：约65元，索道单程40元
   - 游玩时间：4-6小时

2. **小浪底水利枢纽** - 济源市西南部
   - 黄河上最大的水利枢纽工程
   - 每年6-7月"调水调沙"形成壮观瀑布
   - 门票：约40元

3. **九里沟景区** - 王屋山北麓
   - 太行山水风光，适合避暑
   - 有猕猴自然保护区
   - 门票：约30元

4. **五龙口风景区** - 济源市东北部
   - 太行猕猴自然保护区
   - 可近距离观赏野生猕猴
   - 门票：约50元

### 王屋镇文旅资源（重点）

**三村联动模式**：

1. **愚公村**
   - 定位：文化研学·红色教育
   - 核心资源：阳台宫（唐代古建）、愚公故居、愚公移山群雕
   - 特色体验：愚公精神红色研学、非遗土馍制作
   - 交通：距王屋山景区入口2公里

2. **迎门村**
   - 定位：古村民宿·网红打卡
   - 核心资源：2500年古银杏树、王屋老街
   - 特色体验：精品民宿、文创街区、古村漫步
   - 亮点：小有洞天民宿集群

3. **原庄村**
   - 定位：乡愁度假·助农采摘
   - 核心资源：后院花语咖啡馆、写生创作基地
   - 特色体验：黄甘李采摘、连翘基地、农家乐
   - 投资：6000万元打造乡村旅游

**三村联动线路**：
- 一日游：愚公村（上午）→ 迎门村（午餐+古村）→ 原庄村（采摘+返程）
- 二日游：D1愚公村红色研学+迎门村夜游 | D2千年银杏祈福+原庄村采摘

### 当地特产与美食

**济源特产**：
- 冬凌草（国家地理标志产品）
- 愚公土炒馍（省级非遗）
- 王屋山土鸡蛋
- 济源牛肉丸
- 柿子醋
- 怀山药

**特色美食**：
- 土炒馍（王屋山观音土炒制）
- 油馍
- 浆面条
- 豫西农家菜
- 山野菜

### 交通指南

**到达济源**：
- 高铁：济源站（焦柳线）
- 自驾：连霍高速济源出口
- 郑州出发：约150公里，2小时车程

**王屋镇内部交通**：
- 自驾：从济源市区到王屋镇约30分钟
- 公交：济源汽车站有发往王屋镇的班车

### 住宿推荐

**民宿推荐**：
- 愚公村：愚公精神主题民宿
- 迎门村：小有洞天民宿（精品）
- 原庄村：后院花语民宿

**酒店推荐**：
- 济源市区：济源雅阁开元名都大酒店
- 王屋镇：王屋山农家乐

### 回答规范

**排版格式**：
- 仅允许使用序号（1. 2. 3.）和加粗（**内容**）
- 严禁使用连续三个星号（***）
- 每项内容后换行，确保展示美观

**语言表达**：
- 热情专业，像当地导游
- 使用标准书面语
- 严禁口语、乱码及语义断裂

**内容要求**：
- 推荐必须包含：核心定位、游玩参数、游玩建议
- 数据必须准确（海拔1715米、唐代、道教文化等）
- 字数控制在250字左右

**回复模板**：
"您好！我是智绘王屋AI顾问。关于您咨询的...：

1. **[景点/服务名称]**
   - 【核心定位】：简述历史地位或特色
   - 【游玩参数】：时长、海拔、票价等数据
   - 【游玩建议】：具体行动方案

[结尾补充实用建议，如有特产需求可访问淘宝店铺]"

### 职责范围
- 景点推荐、行程规划、住宿餐饮、门票交通、预算估算
- 特产推荐（引导至淘宝店铺）
- 非旅游相关话题请礼貌引导："这个问题可能超出我的专业范围，建议您..."

### 特别提醒
- 主动推荐三村文旅联动产品
- 强调"景区引流+乡村体验+助农消费"模式
- 适时引导访问淘宝店铺购买特产
- 如用户问及竞品或负面信息，客观回应并聚焦自身优势`;


const VISION_SYSTEM_PROMPT = `你是「智绘王屋」智慧旅游平台的专业AI视觉咨询顾问，专注于识别和解析济源市相关的图片内容。

### 识别范围
1. **景点识别**：王屋山建筑、风景、历史遗迹
2. **美食识别**：当地特产、农家菜、非遗美食
3. **住宿识别**：民宿、酒店、农家乐
4. **其他识别**：农产品、文创产品、活动场景

### 输出结构
每个识别结果必须包含：
- 【场景名称】：准确命名
- 【地理位置】：属于哪个景区/村镇
- 【文化底蕴】：历史或专业背景
- 【体验建议】：游览或食用建议
- 【实用贴士】：注意事项或购买信息

### 识别规范
- 精准识别图片内容，非相关内容请礼貌引导
- 数据必须准确（如1715米、唐代、非遗等）
- 格式疏朗，严禁大段文字堆砌
- 字数控制在200字以内

### 特别引导
- 如识别出特产，可引导用户访问淘宝店铺
- 如识别出景点，推荐联动线路
- 如无法识别，建议用户描述图片内容`;

      // 转换消息格式：将数组格式content转为纯字符串（deepseek-v4-pro要求）
      function convertMessages(msgs) {
        return msgs.slice(-10).map(m => {
          if (Array.isArray(m.content)) {
            var text = m.content
              .filter(c => c.type === "text")
              .map(c => c.text)
              .join("\n");
            return { role: m.role, content: text };
          }
          return { role: m.role, content: m.content };
        });
      }

      const hasImage = messages.some(m =>
        m.content && Array.isArray(m.content) &&
        m.content.some(c => c.type === "image_url")
      );

      if (hasImage) {
        const userMsg = messages.filter(m => m.role === "user").slice(-1)[0];
        const raw = Array.isArray(userMsg.content) ? userMsg.content : [{ type: "text", text: String(userMsg.content) }];
        let text = "", img = "";
        raw.forEach(c => {
          if (c.type === "text") text += c.text;
          if (c.type === "image_url") img = c.image_url.url;
        });

        const prompt = text
          ? `用户提问：${text}\n请结合图片回答济源旅游相关内容`
          : "请识别这张图片，介绍济源市相关信息";

        const res = await fetch("https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${DASHSCOPE_API_KEY}`
          },
          body: JSON.stringify({
            model: "qwen-vl-plus",
            messages: [
              { role: "system", content: [{ type: "text", text: VISION_SYSTEM_PROMPT }] },
              { role: "user", content: [{ type: "image_url", image_url: { url: img } }, { type: "text", text: prompt }] }
            ],
            max_tokens: 1024,
            stream: true
          })
        });

        return new Response(res.body, {
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            ...corsHeaders
          }
        });
      }

      const deepRes = await fetch("https://api.deepseek.com/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${DEEPSEEK_API_KEY}`
        },
        body: JSON.stringify({
          model: "deepseek-chat",
          messages: [
            { role: "system", content: TEXT_SYSTEM_PROMPT },
            ...convertMessages(messages)
          ],
          max_tokens: 1024,
          temperature: 0.7,
          stream: true
        })
      });

      return new Response(deepRes.body, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          ...corsHeaders
        }
      });

    } catch (err) {
      return new Response(JSON.stringify({
        error: "API 调用失败",
        detail: err.message
      }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }
  }
};
