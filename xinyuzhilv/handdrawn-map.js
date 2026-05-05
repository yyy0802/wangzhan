(function () {
  'use strict';

  function init() {
    var section = document.getElementById('home');
    if (!section) return;

    section.innerHTML = '';
    section.style.cssText = 'position:relative;height:auto;min-height:420px;overflow:hidden;background:linear-gradient(180deg,#f8f4ec 0%,#f0e8d8 100%);padding:1.2rem 1.5rem;';

    var container = document.createElement('div');
    container.style.cssText = 'max-width:1000px;margin:0 auto;';

    container.innerHTML = `
      <div style="text-align:center;margin-bottom:1rem;">
        <h1 style="font-family:'Noto Serif SC',serif;font-size:1.8rem;color:#8b6914;margin:0;letter-spacing:3px;">济源旅游手绘地图</h1>
        <p style="font-size:0.85rem;color:#8a7a5a;margin-top:0.4rem;">山水济源 · 诗意乡村</p>
      </div>

      <!-- 地图容器 -->
      <div style="position:relative;width:100%;padding-bottom:45%;background:linear-gradient(145deg,#faf8f2 0%,#f5f0e6 50%,#ece6d8 100%);border-radius:18px;box-shadow:0 8px 30px rgba(139,105,20,0.12),inset 0 0 60px rgba(212,188,130,0.1);border:3px solid #d4bc82;overflow:hidden;">

        <!-- SVG地图层 -->
        <svg viewBox="0 0 900 600" style="position:absolute;inset:0;width:100%;height:100%;" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <!-- 山体渐变 -->
            <linearGradient id="mountain1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#8fbc6a"/>
              <stop offset="100%" stop-color="#6a9a4a"/>
            </linearGradient>
            <linearGradient id="mountain2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#a8d48a"/>
              <stop offset="100%" stop-color="#8aaa5a"/>
            </linearGradient>
            <linearGradient id="mountain3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#98c478"/>
              <stop offset="100%" stop-color="#7aaa5a"/>
            </linearGradient>
            <!-- 水面渐变 -->
            <linearGradient id="water" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#89c4e8"/>
              <stop offset="50%" stop-color="#6ba8d4"/>
              <stop offset="100%" stop-color="#5a98c8"/>
            </linearGradient>
            <linearGradient id="river" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#7bb8d8"/>
              <stop offset="50%" stop-color="#89c4e8"/>
              <stop offset="100%" stop-color="#7bb8d8"/>
            </linearGradient>
            <!-- 阴影 -->
            <filter id="shadow">
              <feDropShadow dx="2" dy="3" stdDeviation="2" flood-color="#5a7a3a" flood-opacity="0.25"/>
            </filter>
            <filter id="waterShadow">
              <feDropShadow dx="1" dy="2" stdDeviation="1.5" flood-color="#3a6a9a" flood-opacity="0.2"/>
            </filter>
          </defs>

          <!-- 背景底色 -->
          <rect width="900" height="600" fill="#f5f0e6"/>

          <!-- ========== 西北部山脉群（王屋山区域） ========== -->
          <!-- 远山背景 -->
          <path d="M30,280 Q60,180 100,200 Q130,150 170,190 Q200,130 240,180 Q270,120 310,175 Q340,140 370,185 Q390,160 410,200"
                fill="none" stroke="#b8d4a0" stroke-width="30" stroke-linecap="round" opacity="0.3"/>

          <!-- 王屋山主峰（最高） -->
          <path d="M140,290 Q155,200 170,180 Q180,140 200,120 Q215,100 230,110 Q245,130 250,160 Q260,180 270,200 Q280,250 290,290"
                fill="url(#mountain1)" stroke="#5a8a3a" stroke-width="2" filter="url(#shadow)"/>
          <!-- 山顶积雪 -->
          <path d="M195,125 Q210,100 230,110 Q240,125 235,135 Q220,125 205,130 Z"
                fill="rgba(255,255,255,0.6)" stroke="none"/>
          <!-- 山脊线 -->
          <path d="M170,280 Q190,220 210,180 Q220,160 230,150" fill="none" stroke="#4a7a2a" stroke-width="1.5" opacity="0.6"/>

          <!-- 左侧山峰 -->
          <path d="M60,300 Q80,230 100,210 Q115,190 130,200 Q145,220 150,250 Q155,280 160,300"
                fill="url(#mountain2)" stroke="#5a8a3a" stroke-width="1.5" filter="url(#shadow)"/>

          <!-- 右侧山峰 -->
          <path d="M250,290 Q265,220 280,200 Q295,175 310,185 Q325,200 330,230 Q335,260 340,290"
                fill="url(#mountain3)" stroke="#5a8a3a" stroke-width="1.5" filter="url(#shadow)"/>

          <!-- 远处小山 -->
          <path d="M320,300 Q340,250 360,240 Q375,235 385,250 Q395,270 400,300"
                fill="#b8d4a0" stroke="#8aaa5a" stroke-width="1" opacity="0.7"/>

          <!-- ========== 北部山脉（五龙口方向） ========== -->
          <path d="M620,250 Q640,180 660,160 Q680,140 700,150 Q720,165 730,190 Q740,220 750,250"
                fill="url(#mountain1)" stroke="#5a8a3a" stroke-width="2" filter="url(#shadow)"/>
          <path d="M660,165 Q680,140 700,150 Q710,160 705,170 Q690,155 675,165 Z"
                fill="rgba(255,255,255,0.5)" stroke="none"/>

          <path d="M700,260 Q715,200 730,185 Q745,170 760,180 Q775,195 780,220 Q785,245 790,260"
                fill="url(#mountain2)" stroke="#5a8a3a" stroke-width="1.5" filter="url(#shadow)"/>

          <path d="M760,270 Q775,220 790,210 Q800,205 810,215 Q820,235 825,260 Q828,275 830,280"
                fill="url(#mountain3)" stroke="#5a8a3a" stroke-width="1.5" filter="url(#shadow)"/>

          <!-- ========== 九里沟山脉（王屋山西侧） ========== -->
          <path d="M40,330 Q55,270 70,260 Q85,250 100,260 Q115,275 120,300 Q125,320 130,340"
                fill="url(#mountain2)" stroke="#5a8a3a" stroke-width="1.5" filter="url(#shadow)"/>
          <path d="M20,350 Q35,300 50,290 Q65,280 80,290 Q90,305 95,330 Q98,345 100,360"
                fill="url(#mountain3)" stroke="#5a8a3a" stroke-width="1.5" filter="url(#shadow)"/>

          <!-- ========== 小浪底水库（西南部） ========== -->
          <path d="M150,480 Q180,460 220,455 Q280,445 340,450 Q400,460 440,470 Q470,480 480,490 Q470,500 440,505 Q380,515 300,510 Q220,505 170,495 Q155,490 150,480 Z"
                fill="url(#water)" stroke="#5a98c8" stroke-width="2" filter="url(#waterShadow)"/>
          <!-- 水面波纹 -->
          <path d="M200,475 Q240,465 280,470 Q320,475 360,470" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
          <path d="M220,485 Q260,478 300,482 Q340,486 380,480" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
          <path d="M240,495 Q280,490 320,493 Q360,496 400,490" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1"/>

          <!-- ========== 黄河主河道（从西南流向东北） ========== -->
          <path d="M50,500 Q100,485 150,480 Q200,470 250,465 Q320,455 400,460 Q480,470 550,465 Q620,455 680,465 Q740,475 800,468 Q850,462 900,470"
                fill="none" stroke="url(#river)" stroke-width="12" stroke-linecap="round" filter="url(#waterShadow)"/>
          <!-- 河流高光 -->
          <path d="M60,498 Q120,483 180,478 Q260,468 350,463 Q450,465 540,462 Q630,458 720,468 Q800,475 880,468"
                fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="4" stroke-linecap="round"/>
          <!-- 河流标注 -->
          <text x="500" y="498" fill="#4a7aaa" font-size="14" font-family="'Noto Serif SC',serif" font-weight="600" transform="rotate(-3,500,498)">黄  河</text>

          <!-- ========== 济源市区 ========== -->
          <rect x="420" y="340" width="80" height="50" rx="8" fill="#e8e0d0" stroke="#c9b896" stroke-width="1.5" opacity="0.8"/>
          <rect x="425" y="345" width="70" height="40" rx="5" fill="#f0e8d8" stroke="#d4c8a8" stroke-width="1"/>
          <!-- 房屋示意 -->
          <rect x="435" y="355" width="12" height="15" fill="#d4c8a8" stroke="#b8a878" stroke-width="0.5"/>
          <rect x="455" y="358" width="10" height="12" fill="#d4c8a8" stroke="#b8a878" stroke-width="0.5"/>
          <rect x="472" y="352" width="14" height="18" fill="#d4c8a8" stroke="#b8a878" stroke-width="0.5"/>
          <text x="460" y="380" fill="#8a7a5a" font-size="11" font-family="sans-serif" text-anchor="middle" font-weight="500">济源市区</text>

          <!-- ========== 道路系统 ========== -->
          <!-- 主干道（济源-王屋山） -->
          <path d="M460,385 Q440,400 420,410 Q380,430 350,400 Q320,370 290,340 Q260,310 230,290"
                fill="none" stroke="#c9b896" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
          <path d="M460,385 Q440,400 420,410 Q380,430 350,400 Q320,370 290,340 Q260,310 230,290"
                fill="none" stroke="#f0e8d8" stroke-width="2" stroke-dasharray="8,6" stroke-linecap="round" opacity="0.7"/>

          <!-- 主干道（济源-五龙口） -->
          <path d="M500,360 Q540,340 580,320 Q620,300 660,280 Q690,265 720,260"
                fill="none" stroke="#c9b896" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
          <path d="M500,360 Q540,340 580,320 Q620,300 660,280 Q690,265 720,260"
                fill="none" stroke="#f0e8d8" stroke-width="2" stroke-dasharray="8,6" stroke-linecap="round" opacity="0.7"/>

          <!-- 主干道（济源-小浪底） -->
          <path d="M430,390 Q400,420 370,440 Q340,455 310,465 Q280,475 250,480"
                fill="none" stroke="#c9b896" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
          <path d="M430,390 Q400,420 370,440 Q340,455 310,465 Q280,475 250,480"
                fill="none" stroke="#f0e8d8" stroke-width="2" stroke-dasharray="8,6" stroke-linecap="round" opacity="0.7"/>

          <!-- 山间小路 -->
          <path d="M200,290 Q180,310 170,330 Q160,350 155,370"
                fill="none" stroke="#d4c8a8" stroke-width="2" stroke-dasharray="5,4" opacity="0.5"/>
          <path d="M280,310 Q300,330 310,350 Q320,370 330,390"
                fill="none" stroke="#d4c8a8" stroke-width="2" stroke-dasharray="5,4" opacity="0.5"/>

          <!-- ========== 树林装饰 ========== -->
          <!-- 王屋山树林 -->
          <g fill="#6a9a4a" opacity="0.5">
            <circle cx="160" cy="260" r="8"/>
            <circle cx="180" cy="250" r="6"/>
            <circle cx="200" cy="255" r="7"/>
            <circle cx="220" cy="265" r="8"/>
            <circle cx="250" cy="258" r="6"/>
            <circle cx="270" cy="270" r="7"/>
            <circle cx="140" cy="275" r="6"/>
            <circle cx="300" cy="280" r="5"/>
          </g>

          <!-- 九里沟树林 -->
          <g fill="#7aaa5a" opacity="0.45">
            <circle cx="65" cy="310" r="6"/>
            <circle cx="85" cy="300" r="7"/>
            <circle cx="105" cy="315" r="6"/>
            <circle cx="50" cy="330" r="5"/>
          </g>

          <!-- 五龙口树林 -->
          <g fill="#6a9a4a" opacity="0.45">
            <circle cx="680" cy="245" r="7"/>
            <circle cx="700" cy="238" r="6"/>
            <circle cx="720" cy="250" r="7"/>
            <circle cx="750" cy="242" r="6"/>
            <circle cx="770" cy="255" r="5"/>
          </g>

          <!-- ========== 村庄房屋装饰 ========== -->
          <!-- 愚公村房屋群 -->
          <g fill="#e8dcc8" stroke="#c9a227" stroke-width="1">
            <rect x="215" y="345" width="15" height="12" rx="2"/>
            <path d="M213,345 L222,338 L232,345" fill="#d4a017" stroke="#b8860b" stroke-width="0.8"/>
            <rect x="238" y="348" width="12" height="10" rx="2"/>
            <path d="M236,348 L244,342 L252,348" fill="#d4a017" stroke="#b8860b" stroke-width="0.8"/>
          </g>

          <!-- 迎门村房屋群 -->
          <g fill="#e8dcc8" stroke="#c9a227" stroke-width="1">
            <rect x="310" y="365" width="14" height="11" rx="2"/>
            <path d="M308,365 L317,359 L326,365" fill="#d4a017" stroke="#b8860b" stroke-width="0.8"/>
            <rect x="330" y="368" width="11" height="9" rx="2"/>
            <path d="M328,368 L336,363 L343,368" fill="#d4a017" stroke="#b8860b" stroke-width="0.8"/>
          </g>

          <!-- 原庄村房屋群 -->
          <g fill="#e8dcc8" stroke="#c9a227" stroke-width="1">
            <rect x="268" y="390" width="13" height="10" rx="2"/>
            <path d="M266,390 L275,384 L283,390" fill="#d4a017" stroke="#b8860b" stroke-width="0.8"/>
            <rect x="288" y="393" width="10" height="8" rx="2"/>
            <path d="M286,393 L293,388 L300,393" fill="#d4a017" stroke="#b8860b" stroke-width="0.8"/>
          </g>

          <!-- ========== 指北针 ========== -->
          <g transform="translate(830,50)">
            <circle cx="0" cy="0" r="25" fill="rgba(255,255,255,0.9)" stroke="#c9a227" stroke-width="1.5"/>
            <polygon points="0,-20 4,-6 0,-2 -4,-6" fill="#c9a227"/>
            <polygon points="0,20 4,6 0,2 -4,6" fill="#8a7a5a"/>
            <circle cx="0" cy="0" r="3" fill="#fff" stroke="#8a7a5a" stroke-width="1"/>
            <text x="0" y="-28" fill="#8b6914" font-size="11" font-weight="bold" text-anchor="middle" font-family="serif">N</text>
          </g>

          <!-- ========== 比例尺 ========== -->
          <g transform="translate(700,570)">
            <line x1="0" y1="0" x2="100" y2="0" stroke="#8a7a5a" stroke-width="2"/>
            <line x1="0" y1="-4" x2="0" y2="4" stroke="#8a7a5a" stroke-width="2"/>
            <line x1="50" y1="-3" x2="50" y2="3" stroke="#8a7a5a" stroke-width="1.5"/>
            <line x1="100" y1="-4" x2="100" y2="4" stroke="#8a7a5a" stroke-width="2"/>
            <text x="0" y="14" fill="#8a7a5a" font-size="9" text-anchor="middle">0</text>
            <text x="50" y="14" fill="#8a7a5a" font-size="9" text-anchor="middle">10km</text>
            <text x="100" y="14" fill="#8a7a5a" font-size="9" text-anchor="middle">20km</text>
          </g>
        </svg>

        <!-- ========== 景区标记（HTML层） ========== -->

        <!-- 王屋山景区 -->
        <div class="map-marker" style="position:absolute;left:22%;top:32%;transform:translate(-50%,-50%);">
          <div class="marker-icon" style="width:60px;height:60px;background:linear-gradient(135deg,#8b6914 0%,#c9a227 50%,#e8c547 100%);border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(139,105,20,0.45),0 0 30px rgba(201,162,39,0.2);border:3px solid #fff;margin:0 auto;position:relative;">
            <svg viewBox="0 0 40 40" width="30" height="30">
              <path d="M6,34 L16,10 L20,18 L24,6 L34,34 Z" fill="#fff" stroke="#8b6914" stroke-width="1.5"/>
              <path d="M18,10 L24,6 L26,16 Z" fill="rgba(255,255,255,0.7)"/>
            </svg>
            <!-- 脉冲动画 -->
            <div style="position:absolute;inset:-8px;border-radius:50%;border:2px solid rgba(201,162,39,0.4);animation:ping 2s cubic-bezier(0,0,0.2,1) infinite;"></div>
          </div>
          <div style="text-align:center;margin-top:10px;background:rgba(255,255,255,0.92);padding:6px 12px;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.1);">
            <div style="font-family:'Noto Serif SC',serif;font-size:1.05rem;font-weight:700;color:#8b6914;">王屋山</div>
            <div style="font-size:0.7rem;color:#6b5a3a;margin-top:2px;">天下第一洞天 · 5A景区</div>
          </div>
          <a href="#overview" style="position:absolute;inset:-10px;z-index:2;"></a>
        </div>

        <!-- 九里沟景区 -->
        <div class="map-marker" style="position:absolute;left:10%;top:52%;transform:translate(-50%,-50%);">
          <div class="marker-icon" style="width:50px;height:50px;background:linear-gradient(135deg,#4a8a2a 0%,#6aaa4a 50%,#8bc46a 100%);border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 15px rgba(74,138,42,0.4);border:3px solid #fff;margin:0 auto;">
            <svg viewBox="0 0 32 32" width="24" height="24">
              <path d="M16,4 L8,24 L12,24 L6,30 L26,30 L20,24 L24,24 Z" fill="#fff" stroke="#4a8a2a" stroke-width="1"/>
            </svg>
          </div>
          <div style="text-align:center;margin-top:8px;background:rgba(255,255,255,0.9);padding:5px 10px;border-radius:6px;box-shadow:0 2px 6px rgba(0,0,0,0.08);">
            <div style="font-family:'Noto Serif SC',serif;font-size:0.95rem;font-weight:700;color:#4a8a2a;">九里沟</div>
            <div style="font-size:0.65rem;color:#6b5a3a;">自然山水</div>
          </div>
        </div>

        <!-- 五龙口景区 -->
        <div class="map-marker" style="position:absolute;left:80%;top:38%;transform:translate(-50%,-50%);">
          <div class="marker-icon" style="width:50px;height:50px;background:linear-gradient(135deg,#c47a10 0%,#e8a020 50%,#f0c040 100%);border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 15px rgba(196,122,16,0.4);border:3px solid #fff;margin:0 auto;">
            <svg viewBox="0 0 32 32" width="24" height="24">
              <circle cx="16" cy="14" r="10" fill="#fff" stroke="#c47a10" stroke-width="1.5"/>
              <circle cx="10" cy="11" r="4" fill="#fff" stroke="#c47a10" stroke-width="1"/>
              <circle cx="22" cy="11" r="4" fill="#fff" stroke="#c47a10" stroke-width="1"/>
              <circle cx="13" cy="13" r="2" fill="#333"/>
              <circle cx="19" cy="13" r="2" fill="#333"/>
              <ellipse cx="16" cy="18" rx="4" ry="2.5" fill="#f0d0b0"/>
              <path d="M12,21 Q16,25 20,21" fill="none" stroke="#333" stroke-width="1.5"/>
            </svg>
          </div>
          <div style="text-align:center;margin-top:8px;background:rgba(255,255,255,0.9);padding:5px 10px;border-radius:6px;box-shadow:0 2px 6px rgba(0,0,0,0.08);">
            <div style="font-family:'Noto Serif SC',serif;font-size:0.95rem;font-weight:700;color:#c47a10;">五龙口</div>
            <div style="font-size:0.65rem;color:#6b5a3a;">太行猕猴</div>
          </div>
        </div>

        <!-- 小浪底景区 -->
        <div class="map-marker" style="position:absolute;left:30%;top:80%;transform:translate(-50%,-50%);">
          <div class="marker-icon" style="width:54px;height:54px;background:linear-gradient(135deg,#2a6a9a 0%,#4a8ab8 50%,#6aaad0 100%);border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 15px rgba(42,106,154,0.4);border:3px solid #fff;margin:0 auto;">
            <svg viewBox="0 0 32 32" width="26" height="26">
              <path d="M16,6 Q8,16 16,28 Q24,16 16,6 Z" fill="#fff" stroke="#2a6a9a" stroke-width="1.5"/>
              <path d="M10,18 Q16,13 22,18" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="2.5"/>
              <path d="M12,22 Q16,18 20,22" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="1.5"/>
            </svg>
          </div>
          <div style="text-align:center;margin-top:8px;background:rgba(255,255,255,0.9);padding:5px 10px;border-radius:6px;box-shadow:0 2px 6px rgba(0,0,0,0.08);">
            <div style="font-family:'Noto Serif SC',serif;font-size:1rem;font-weight:700;color:#2a6a9a;">小浪底</div>
            <div style="font-size:0.65rem;color:#6b5a3a;">黄河水利枢纽</div>
          </div>
        </div>

        <!-- ========== 三村标记 ========== -->

        <!-- 愚公村 -->
        <div class="map-village" style="position:absolute;left:26%;top:56%;transform:translate(-50%,-50%);">
          <div style="width:40px;height:40px;background:linear-gradient(135deg,#28a745 0%,#20c997 100%);border-radius:8px;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(40,167,69,0.35);border:2.5px solid #fff;margin:0 auto;transform:rotate(-5deg);">
            <svg viewBox="0 0 24 24" width="20" height="20">
              <rect x="4" y="10" width="16" height="11" fill="#fff" rx="1"/>
              <path d="M2,10 L12,2 L22,10 Z" fill="#fff"/>
              <rect x="9" y="14" width="6" height="7" fill="#f0e6d4" rx="0.5"/>
              <circle cx="12" cy="8" r="1.5" fill="#ff6b6b"/>
            </svg>
          </div>
          <div style="text-align:center;margin-top:5px;background:rgba(40,167,69,0.9);color:#fff;padding:3px 8px;border-radius:10px;font-size:0.75rem;font-weight:600;white-space:nowrap;">
            愚公村
          </div>
          <a href="#villages" style="position:absolute;inset:-8px;z-index:2;"></a>
        </div>

        <!-- 迎门村 -->
        <div class="map-village" style="position:absolute;left:35%;top:60%;transform:translate(-50%,-50%);">
          <div style="width:40px;height:40px;background:linear-gradient(135deg,#28a745 0%,#20c997 100%);border-radius:8px;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(40,167,69,0.35);border:2.5px solid #fff;margin:0 auto;transform:rotate(3deg);">
            <svg viewBox="0 0 24 24" width="20" height="20">
              <rect x="4" y="10" width="16" height="11" fill="#fff" rx="1"/>
              <path d="M2,10 L12,2 L22,10 Z" fill="#fff"/>
              <rect x="9" y="14" width="6" height="7" fill="#f0e6d4" rx="0.5"/>
              <circle cx="12" cy="8" r="1.5" fill="#ff6b6b"/>
            </svg>
          </div>
          <div style="text-align:center;margin-top:5px;background:rgba(40,167,69,0.9);color:#fff;padding:3px 8px;border-radius:10px;font-size:0.75rem;font-weight:600;white-space:nowrap;">
            迎门村
          </div>
          <a href="#villages" style="position:absolute;inset:-8px;z-index:2;"></a>
        </div>

        <!-- 原庄村 -->
        <div class="map-village" style="position:absolute;left:30%;top:66%;transform:translate(-50%,-50%);">
          <div style="width:40px;height:40px;background:linear-gradient(135deg,#28a745 0%,#20c997 100%);border-radius:8px;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(40,167,69,0.35);border:2.5px solid #fff;margin:0 auto;transform:rotate(-2deg);">
            <svg viewBox="0 0 24 24" width="20" height="20">
              <rect x="4" y="10" width="16" height="11" fill="#fff" rx="1"/>
              <path d="M2,10 L12,2 L22,10 Z" fill="#fff"/>
              <rect x="9" y="14" width="6" height="7" fill="#f0e6d4" rx="0.5"/>
              <circle cx="12" cy="8" r="1.5" fill="#ff6b6b"/>
            </svg>
          </div>
          <div style="text-align:center;margin-top:5px;background:rgba(40,167,69,0.9);color:#fff;padding:3px 8px;border-radius:10px;font-size:0.75rem;font-weight:600;white-space:nowrap;">
            原庄村
          </div>
          <a href="#villages" style="position:absolute;inset:-8px;z-index:2;"></a>
        </div>

        <!-- ========== 三村连线 ========== -->
        <svg style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M26,56 L35,60 L30,66 Z" fill="none" stroke="rgba(40,167,69,0.4)" stroke-width="0.4" stroke-dasharray="2,1.5"/>
        </svg>

        <!-- ========== 装饰文字 ========== -->
        <div style="position:absolute;right:25px;top:90px;font-family:'Ma Shan Zheng','Long Cang',cursive;font-size:1.3rem;color:#c9a227;opacity:0.5;transform:rotate(8deg);">王屋仙境</div>
        <div style="position:absolute;left:25px;bottom:80px;font-family:'Ma Shan Zheng','Long Cang',cursive;font-size:1.1rem;color:#7a6430;opacity:0.4;transform:rotate(-5deg);">黄河之水</div>

        <!-- ========== 图例 ========== -->
        <div style="position:absolute;left:18px;bottom:18px;background:rgba(255,255,255,0.95);border:1.5px solid #d4bc82;border-radius:12px;padding:12px 16px;font-size:0.72rem;box-shadow:0 3px 12px rgba(0,0,0,0.08);">
          <div style="font-weight:700;color:#8b6914;margin-bottom:8px;font-size:0.78rem;letter-spacing:1px;">图 例</div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
            <span style="width:16px;height:16px;background:linear-gradient(135deg,#8b6914,#c9a227);border-radius:50%;display:inline-block;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,0.15);"></span>
            <span style="color:#555;">景区景点</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
            <span style="width:16px;height:16px;background:linear-gradient(135deg,#28a745,#20c997);border-radius:4px;display:inline-block;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,0.15);"></span>
            <span style="color:#555;">特色乡村</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
            <span style="width:16px;height:4px;background:linear-gradient(90deg,#7bb8d8,#89c4e8);display:inline-block;border-radius:2px;"></span>
            <span style="color:#555;">黄河水系</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="width:16px;height:0;border-top:2.5px dashed #c9b896;display:inline-block;"></span>
            <span style="color:#555;">交通道路</span>
          </div>
        </div>
      </div>

      <!-- ========== 底部快捷入口 ========== -->
      <div style="display:flex;justify-content:center;gap:1.5rem;margin-top:1rem;flex-wrap:wrap;">
        <a href="#villages" style="display:inline-flex;align-items:center;gap:8px;padding:0.75rem 1.8rem;background:linear-gradient(135deg,#c9a227 0%,#b8920a 100%);color:#fff;border-radius:28px;font-weight:600;font-size:0.95rem;text-decoration:none;box-shadow:0 4px 15px rgba(201,162,39,0.35);transition:all 0.3s ease;letter-spacing:1px;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          探索三村
        </a>
        <a href="#products" style="display:inline-flex;align-items:center;gap:8px;padding:0.75rem 1.8rem;background:transparent;color:#8b6914;border:2.5px solid #c9a227;border-radius:28px;font-weight:600;font-size:0.95rem;text-decoration:none;transition:all 0.3s ease;letter-spacing:1px;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          助农好物
        </a>
      </div>
    `;

    section.appendChild(container);

    // 添加样式
    var style = document.createElement('style');
    style.textContent = `
      @keyframes ping {
        75%, 100% {
          transform: scale(2);
          opacity: 0;
        }
      }
      .map-marker {
        z-index: 5;
        transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
      }
      .map-marker:hover {
        z-index: 15;
        transform: translate(-50%,-50%) scale(1.1);
      }
      .map-marker:hover .marker-icon {
        box-shadow: 0 8px 30px rgba(0,0,0,0.3) !important;
      }
      .map-village {
        z-index: 4;
        transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
      }
      .map-village:hover {
        z-index: 15;
        transform: translate(-50%,-50%) scale(1.15);
      }
    `;
    document.head.appendChild(style);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
