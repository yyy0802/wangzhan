(function () {
  'use strict';

  // ---------- 图片懒加载动画 ----------
  function initImageLoading() {
    var lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    lazyImages.forEach(function(img) {
      var container = img.parentElement;
      if (container && !container.classList.contains('img-container')) {
        container.classList.add('img-container');
      }
      
      img.addEventListener('load', function() {
        img.classList.add('loaded');
        if (container) {
          container.classList.add('loaded');
        }
      });
      
      if (img.complete) {
        img.classList.add('loaded');
        if (container) {
          container.classList.add('loaded');
        }
      }
    });

    if ('IntersectionObserver' in window) {
      var imageObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            var img = entry.target;
            var src = img.getAttribute('data-src') || img.getAttribute('src');
            if (src && !img.src) {
              img.src = src;
            }
            observer.unobserve(img);
          }
        });
      }, {
        rootMargin: '50px',
        threshold: 0.1
      });

      lazyImages.forEach(function(img) {
        imageObserver.observe(img);
      });
    }
  }

  // ---------- 页面加载动画 ----------
  window.addEventListener('load', function() {
    var loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
      setTimeout(function() {
        loadingScreen.classList.add('hidden');
      }, 500);
    }
    initImageLoading();
  });

  // 备用方案：DOM加载完成后隐藏
  document.addEventListener('DOMContentLoaded', function() {
    var loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen && document.readyState === 'interactive') {
      setTimeout(function() {
        loadingScreen.classList.add('hidden');
      }, 800);
    }
    initImageLoading();
  });

  // ---------- 导航栏滚动效果 ----------
  var header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // ---------- 汉堡菜单 ----------
  var navToggle = document.getElementById('nav-toggle');
  var mainNav = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // 点击导航链接后关闭菜单
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // 点击页面其他地方关闭菜单
    document.addEventListener('click', function (e) {
      if (!navToggle.contains(e.target) && !mainNav.contains(e.target)) {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ---------- 轮播图 ----------
  var slides = document.querySelectorAll('.hero .slide');
  var dotsContainer = document.querySelector('.hero .carousel-dots');
  var currentSlide = 0;
  var slideInterval;

  var dotInactiveSrc, dotActiveSrc, useDotUrlIcons;
  function goToSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach(function (s, i) {
      s.classList.toggle('active', i === currentSlide);
    });
    var dots = dotsContainer && dotsContainer.querySelectorAll('.dot');
    if (dots) {
      dots.forEach(function (d, i) {
        d.classList.toggle('active', i === currentSlide);
        var img = d.querySelector('.dot-icon-img');
        if (img && useDotUrlIcons && dotInactiveSrc && dotActiveSrc) img.src = i === currentSlide ? dotActiveSrc : dotInactiveSrc;
      });
    }
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  if (slides.length && dotsContainer) {
    var dotIcon = dotsContainer.getAttribute('data-dot-icon') || '';
    var dotIconActive = dotsContainer.getAttribute('data-dot-icon-active') || '';
    var defaultInactive = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4" fill="white" opacity="0.5"/></svg>');
    var defaultActive = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4" fill="white"/></svg>');
    dotInactiveSrc = dotIcon || defaultInactive;
    dotActiveSrc = dotIconActive || defaultActive;
    useDotUrlIcons = !!(dotIcon || dotIconActive);
    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', '第' + (i + 1) + '张');
      var img = document.createElement('img');
      img.src = i === 0 ? dotActiveSrc : dotInactiveSrc;
      img.alt = '';
      img.className = 'dot-icon-img';
      dot.appendChild(img);
      dot.addEventListener('click', function () { goToSlide(i); });
      dotsContainer.appendChild(dot);
    });
    document.querySelector('.hero .carousel-btn.next').addEventListener('click', nextSlide);
    document.querySelector('.hero .carousel-btn.prev').addEventListener('click', prevSlide);
    slideInterval = setInterval(nextSlide, 5000);
  }

  // ---------- 锚点跳转：滚动到内容标题居中 ----------
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href') === '#') return;
    var id = a.getAttribute('href').slice(1);
    if (!id) return;
    var target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    var titleEl = target.querySelector('.section-title') || target.querySelector('h2') || target.querySelector('h1') || target;
    var rect = titleEl.getBoundingClientRect();
    var currentScroll = window.scrollY || window.pageYOffset;
    var elementCenterY = currentScroll + rect.top + rect.height / 2;
    var viewportHalf = window.innerHeight / 2;
    var targetScroll = elementCenterY - viewportHalf;
    var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    targetScroll = Math.max(0, Math.min(targetScroll, maxScroll));
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    if (history.replaceState) history.replaceState(null, '', '#' + id);
    else location.hash = id;
  });

  // // ---------- 济源特产：点击随机跳转指定淘宝商品链接 ----------
  // var taobaoRandomLinks = [
  //   'https://item.taobao.com/item.htm?id=1020138422690&mi_id=0000wu0zFCa_kk2EnVlXEYLKKWI49r2JV9lW0MO66oe0cmE&spm=a21xtw.29178619.0.0&xxc=shop',
  //   'https://item.taobao.com/item.htm?id=1021229637317&mi_id=0000hbuiDnImgB6IlpULSdIOQWaxhJN4BeXtK5zmZyZ9nGg&spm=a21xtw.29178619.0.0&xxc=shop',
  //   'https://item.taobao.com/item.htm?id=1022010168148&mi_id=0000-dJgjV963-Rnl7qlACqGyA5gFomeMAj0ftskpi7uV7E&spm=a21xtw.29178619.0.0&xxc=shop'
  // ];
  // document.querySelectorAll('.taobao-random').forEach(function (el) {
  //   el.addEventListener('click', function (e) {
  //     e.preventDefault();
  //     var url = taobaoRandomLinks[Math.floor(Math.random() * taobaoRandomLinks.length)];
  //     window.open(url, '_blank', 'noopener,noreferrer');
  //   });
  // });

  // ---------- 热销/文创横向滚动（支持多个轮播） ----------
  document.querySelectorAll('.featured-carousel').forEach(function (carousel) {
    var track = carousel.querySelector('.feat-track');
    var prevBtn = carousel.querySelector('.feat-btn.prev');
    var nextBtn = carousel.querySelector('.feat-btn.next');
    if (track && prevBtn) prevBtn.addEventListener('click', function () {
      track.scrollBy({ left: -220, behavior: 'smooth' });
    });
    if (track && nextBtn) nextBtn.addEventListener('click', function () {
      track.scrollBy({ left: 220, behavior: 'smooth' });
    });
  });

  // ---------- 淘宝店铺跳转（店铺未建好：显示提示弹窗） ----------
  var taobaoModal = document.getElementById('taobao-modal');
  var closeTaobaoModal = document.getElementById('close-taobao-modal');

  function openTaobaoModal() {
    if (taobaoModal) {
      taobaoModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeTaobaoModalFn() {
    if (taobaoModal) {
      taobaoModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('a[href="#taobao"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      openTaobaoModal();
    });
  });

  if (closeTaobaoModal) closeTaobaoModal.addEventListener('click', closeTaobaoModalFn);
  if (taobaoModal) {
    taobaoModal.addEventListener('click', function (e) {
      if (e.target === taobaoModal) closeTaobaoModalFn();
    });
  }

  // ---------- 背景音乐播放器 ----------
  (function () {
    var musicBtn = document.getElementById('music-btn');
    var bgMusic = document.getElementById('bg-music');
    var iconPlay = musicBtn ? musicBtn.querySelector('.music-icon-play') : null;
    var iconPause = musicBtn ? musicBtn.querySelector('.music-icon-pause') : null;

    if (!musicBtn || !bgMusic) return;

    function updateIcon(playing) {
      if (iconPlay) iconPlay.style.display = playing ? 'none' : 'block';
      if (iconPause) iconPause.style.display = playing ? 'block' : 'none';
      if (playing) {
        musicBtn.classList.add('playing');
        musicBtn.setAttribute('aria-label', '暂停背景音乐');
      } else {
        musicBtn.classList.remove('playing');
        musicBtn.setAttribute('aria-label', '播放背景音乐');
      }
    }

    musicBtn.addEventListener('click', function () {
      if (bgMusic.paused) {
        bgMusic.play().then(function () {
          updateIcon(true);
        }).catch(function () {
          // 自动播放被浏览器阻止，忽略
        });
      } else {
        bgMusic.pause();
        updateIcon(false);
      }
    });

    bgMusic.addEventListener('ended', function () {
      updateIcon(false);
    });
  })();

  // ---------- 图片轮播（模拟视频） ----------
  (function () {
    var container = document.getElementById('slideshow-cunshiguan');
    if (!container) return;

    var images = container.querySelectorAll('.slide-img');
    var dotsWrap = document.getElementById('dots-cunshiguan');
    var prevBtn = container.querySelector('.slide-prev');
    var nextBtn = container.querySelector('.slide-next');
    var currentSlide = 0;
    var slideTimer;

    function goToSlide(index) {
      if (!images.length) return;
      currentSlide = (index + images.length) % images.length;
      for (var i = 0; i < images.length; i++) {
        if (i === currentSlide) {
          images[i].classList.add('active');
        } else {
          images[i].classList.remove('active');
        }
      }
      var dots = dotsWrap.querySelectorAll('.slide-dot');
      for (var j = 0; j < dots.length; j++) {
        if (j === currentSlide) {
          dots[j].classList.add('active');
        } else {
          dots[j].classList.remove('active');
        }
      }
    }

    // 生成圆点
    for (var i = 0; i < images.length; i++) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slide-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', '第' + (i + 1) + '张');
      (function (idx) {
        dot.addEventListener('click', function () { goToSlide(idx); resetTimer(); });
      })(i);
      dotsWrap.appendChild(dot);
    }

    function nextSlide() { goToSlide(currentSlide + 1); }
    function prevSlide() { goToSlide(currentSlide - 1); }

    function resetTimer() {
      clearInterval(slideTimer);
      slideTimer = setInterval(nextSlide, 3000);
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { prevSlide(); resetTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { nextSlide(); resetTimer(); });

    // 鼠标悬停暂停
    container.addEventListener('mouseenter', function () { clearInterval(slideTimer); });
    container.addEventListener('mouseleave', function () { resetTimer(); });

    // 启动自动轮播
    slideTimer = setInterval(nextSlide, 3000);
  })();

  // ---------- 返回顶部按钮 ----------
  (function () {
    var btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  })();

  // ---------- 视频详情展开 ----------
  (function () {
    var toggles = document.querySelectorAll('.detail-toggle');
    for (var i = 0; i < toggles.length; i++) {
      toggles[i].addEventListener('click', function () {
        var targetId = this.getAttribute('data-target');
        var detail = document.getElementById(targetId);
        if (!detail) return;
        var isOpen = detail.classList.contains('open');
        if (isOpen) {
          detail.classList.remove('open');
          this.classList.remove('open');
          this.textContent = '查看详情';
        } else {
          detail.classList.add('open');
          this.classList.add('open');
          this.textContent = '收起详情';
        }
      });
    }
  })();

  // ---------- AI 智能咨询（支持图片） ----------
  var aiWidget = document.getElementById('ai-chat-widget');
  var aiMessages = document.getElementById('ai-messages');
  var aiForm = document.getElementById('ai-chat-form');
  var aiInput = document.getElementById('ai-input');
  var openAiChat = document.getElementById('open-ai-chat');
  var openAiChatText = document.getElementById('open-ai-chat-text');
  var quickAi = document.getElementById('quick-ai');
  var footerAi = document.getElementById('footer-ai');
  var closeAiChat = document.getElementById('close-ai-chat');
  var imageInput = document.getElementById('ai-image-input');
  var imagePreview = document.getElementById('ai-image-preview');
  var previewImg = document.getElementById('ai-preview-img');
  var previewRemove = document.getElementById('ai-preview-remove');
  var aiSendBtn = document.querySelector('.ai-send-btn');

  var chatHistory = [];
  var pendingImage = null;

  function fillQuestionInput(question) {
    if (!aiInput) return;
    aiInput.value = question;
    aiInput.focus();
    var len = aiInput.value.length;
    if (typeof aiInput.setSelectionRange === 'function') {
      aiInput.setSelectionRange(len, len);
    }
  }

  function setQuestionWithoutFocus(question) {
    if (!aiInput) return;
    aiInput.value = question;
  }

  function showImagePreview(dataUrl) {
    pendingImage = dataUrl;
    if (previewImg) previewImg.src = dataUrl;
    if (imagePreview) {
      imagePreview.removeAttribute('hidden');
      imagePreview.setAttribute('aria-hidden', 'false');
    }
  }

  function hideImagePreview() {
    pendingImage = null;
    if (previewImg) previewImg.src = '';
    if (imagePreview) {
      imagePreview.setAttribute('hidden', '');
      imagePreview.setAttribute('aria-hidden', 'true');
    }
    if (imageInput) imageInput.value = '';
  }



  function openAiWidget() {
    if (aiWidget) {
      aiWidget.setAttribute('aria-hidden', 'false');
      if (aiInput) aiInput.focus();
    }
  }

  function closeAiWidget() {
    if (aiWidget) aiWidget.setAttribute('aria-hidden', 'true');
  }

  var feedbackAi = document.getElementById('feedback-ai');
  [openAiChat, openAiChatText, quickAi, footerAi, feedbackAi].forEach(function (el) {
    if (el) el.addEventListener('click', function (e) {
      e.preventDefault();
      // 切换弹框显示/隐藏状态
      if (aiWidget) {
        var isHidden = aiWidget.getAttribute('aria-hidden') === 'true';
        if (isHidden) {
          openAiWidget();
        } else {
          closeAiWidget();
        }
      }
    });
  });

  if (closeAiChat) closeAiChat.addEventListener('click', closeAiWidget);

  if (aiSendBtn && aiForm) {
    aiSendBtn.addEventListener('click', function (e) {
      e.preventDefault();
      // 使用更兼容的方式提交表单
      var submitEvent = new Event('submit', { bubbles: true, cancelable: true });
      aiForm.dispatchEvent(submitEvent);
    });
  }

  function parseMarkdown(text) {
    if (!text) return '';
    text = text.replace(/### (.+)/g, '<h3>$1</h3>');
    text = text.replace(/## (.+)/g, '<h2>$1</h2>');
    text = text.replace(/\*\*\*(.+)\*\*\*/g, '<strong>$1</strong>');
    text = text.replace(/\*\*(.+)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/\*(.+)\*/g, '<em>$1</em>');
    text = text.replace(/\n/g, '<br/>');
    text = text.replace(/####/g, '');
    text = text.replace(/\*\*\*/g, '');
    return text;
  }

  function appendMessage(isUser, content) {
    if (!aiMessages) return;
    var div = document.createElement('div');
    div.className = 'ai-msg ' + (isUser ? 'user' : 'bot');
    var p = document.createElement('p');
    var parsedContent = isUser ? content : parseMarkdown(content);
    p.innerHTML = parsedContent;
    div.appendChild(p);
    
    // 添加时间戳
    var timeSpan = document.createElement('div');
    timeSpan.className = 'ai-msg-time';
    var now = new Date();
    var timeString = now.getHours().toString().padStart(2, '0') + ':' + 
                     now.getMinutes().toString().padStart(2, '0');
    timeSpan.textContent = timeString;
    div.appendChild(timeSpan);
    
    // 添加状态指示（仅用户消息）
    if (isUser) {
      var statusSpan = document.createElement('span');
      statusSpan.className = 'ai-msg-status';
      timeSpan.appendChild(statusSpan);
    }
    
    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  function appendImageMessage(imgSrc) {
    if (!aiMessages) return;
    var div = document.createElement('div');
    div.className = 'ai-msg user';
    var img = document.createElement('img');
    img.src = imgSrc;
    img.alt = '用户上传';
    img.style.cssText = 'max-width:100%;max-height:180px;border-radius:8px;display:block;margin-bottom:4px;';
    div.appendChild(img);
    
    // 添加时间戳
    var timeSpan = document.createElement('div');
    timeSpan.className = 'ai-msg-time';
    var now = new Date();
    var timeString = now.getHours().toString().padStart(2, '0') + ':' + 
                     now.getMinutes().toString().padStart(2, '0');
    timeSpan.textContent = timeString;
    div.appendChild(timeSpan);
    
    // 添加状态指示
    var statusSpan = document.createElement('span');
    statusSpan.className = 'ai-msg-status';
    timeSpan.appendChild(statusSpan);
    
    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  function appendTypingIndicator() {
    if (!aiMessages) return;
    var div = document.createElement('div');
    div.className = 'ai-msg-typing';
    div.id = 'ai-typing';
    div.innerHTML = 'AI正在思考中<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  function removeTypingIndicator() {
    var el = document.getElementById('ai-typing');
    if (el) el.parentNode.removeChild(el);
  }

  function compressImage(file, maxW, maxH, quality, callback) {
    var reader = new FileReader();
    reader.onload = function (e) {
      var img = new Image();
      img.onload = function () {
        var w = img.width, h = img.height;
        if (w > maxW || h > maxH) {
          var ratio = Math.min(maxW / w, maxH / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        var canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        callback(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = function () { callback(null); };
      img.src = e.target.result;
    };
    reader.onerror = function () { callback(null); };
    reader.readAsDataURL(file);
  }

  // 快捷问题按钮处理（在DOM加载完成后添加）
  function initQuickQuestions() {
    var quickQuestions = document.querySelectorAll('.ai-quick-question');
    quickQuestions.forEach(function(btn) {
      btn.addEventListener('click', function() {
        var question = this.getAttribute('data-question');
        setQuestionWithoutFocus(question || '');
        // 自动提交表单
        if (aiForm) {
          var submitEvent = new Event('submit', { bubbles: true, cancelable: true });
          aiForm.dispatchEvent(submitEvent);
        }
      });
    });
  }
  
  // 初始化快捷问题按钮（确保DOM加载完成）
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initQuickQuestions);
  } else {
    initQuickQuestions();
  }

  // 推荐问题功能
  var recommendations = document.getElementById('ai-recommendations');
  var recommendationList = document.getElementById('ai-recommendation-list');
  
  // 推荐问题库
  var recommendationQuestions = [
    '当地有哪些好玩的景点？',
    '推荐一下当地的美食',
    '我想住民宿，有什么推荐？',
    '王屋山景区的门票价格是多少？',
    '从郑州怎么去王屋山？',
    '王屋山的最佳旅游季节是什么时候？',
    '当地有哪些特色农产品？',
    '推荐一下当地的旅游路线',
    '王屋山有哪些历史文化景点？',
    '当地的交通情况怎么样？'
  ];
  
  // 显示推荐问题
  function showRecommendations(query) {
    if (!recommendations || !recommendationList) return;
    
    // 过滤推荐问题
    var filteredQuestions = recommendationQuestions.filter(function(question) {
      return question.toLowerCase().includes(query.toLowerCase());
    });
    
    if (filteredQuestions.length > 0 && query.length > 1) {
      // 清空推荐列表
      recommendationList.innerHTML = '';
      
      // 添加推荐问题
      filteredQuestions.forEach(function(question) {
        var item = document.createElement('div');
        item.className = 'ai-recommendation-item';
        item.textContent = question;
        // 桌面端先触发 blur，可能导致 click 丢失；用 mousedown 兜底提交。
        item.addEventListener('mousedown', function(event) {
          event.preventDefault();
          setQuestionWithoutFocus(question);
          hideRecommendations();
          // 自动提交表单
          if (aiForm) {
            var submitEvent = new Event('submit', { bubbles: true, cancelable: true });
            aiForm.dispatchEvent(submitEvent);
          }
        });
        item.addEventListener('click', function() {
          setQuestionWithoutFocus(question);
          hideRecommendations();
          // 自动提交表单
          if (aiForm) {
            var submitEvent = new Event('submit', { bubbles: true, cancelable: true });
            aiForm.dispatchEvent(submitEvent);
          }
        });
        recommendationList.appendChild(item);
      });
      
      // 显示推荐列表
      recommendations.removeAttribute('hidden');
    } else {
      hideRecommendations();
    }
  }
  
  // 隐藏推荐问题
  function hideRecommendations() {
    if (recommendations) {
      recommendations.setAttribute('hidden', '');
    }
  }
  
  // 初始化推荐问题功能
  function initRecommendations() {
    if (aiInput) {
      var inputTimer;
      aiInput.addEventListener('input', function() {
        clearTimeout(inputTimer);
        inputTimer = setTimeout(function() {
          var query = aiInput.value;
          showRecommendations(query);
        }, 300); // 300ms防抖
      });
      
      // 失去焦点时隐藏推荐
      aiInput.addEventListener('blur', function() {
        // 延迟隐藏，以便点击推荐项
        setTimeout(hideRecommendations, 200);
      });
      
      // 获取焦点时显示推荐
      aiInput.addEventListener('focus', function() {
        var query = this.value;
        if (query.length > 1) {
          showRecommendations(query);
        }
      });
    }
    
    // 点击其他地方隐藏推荐（使用事件委托优化）
    document.addEventListener('click', function(e) {
      if (recommendations && !recommendations.contains(e.target) && e.target !== aiInput) {
        hideRecommendations();
      }
    });
  }
  
  // 初始化推荐问题功能（确保DOM加载完成）
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRecommendations);
  } else {
    initRecommendations();
  }

  if (imageInput) {
    imageInput.addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      compressImage(file, 1024, 1024, 0.75, function (dataUrl) {
        if (!dataUrl) { alert('图片处理失败，请重试'); return; }
        showImagePreview(dataUrl);
      });
      imageInput.value = '';
    });
  }

  if (previewRemove) {
    previewRemove.addEventListener('click', function () {
      hideImagePreview();
    });
  }



  // 已改为你的自定义域名
  function getAiChatUrl() {
   return "https://aaa.xinyuzhilv.xyz/api/chat";
  }

  // 确保DOM元素加载完成后再添加事件监听器
  function initAiForm() {
    if (aiForm && aiInput && aiMessages) {
      aiForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var question = (aiInput.value || '').trim();
        if (!question && !pendingImage) {
          return;
        }

        var sentImage = pendingImage;

        if (sentImage) {
          appendImageMessage(sentImage);
        }
        if (question) {
          appendMessage(true, question);
        }

        var userContent = question || '请描述这张图片里的内容';
        var msgPayload;
        if (sentImage) {
          msgPayload = {
            role: 'user',
            content: [
              { type: 'text', text: userContent },
              { type: 'image_url', image_url: { url: sentImage } }
            ]
          };
        } else {
          msgPayload = { role: 'user', content: userContent };
        }
        chatHistory.push(msgPayload);

        aiInput.value = '';

        if (sentImage) {
          hideImagePreview();
        }

        appendTypingIndicator();

        fetch(getAiChatUrl(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: chatHistory })
        }).then(async function(res) {
          if (!res.ok) {
            removeTypingIndicator();
            throw new Error('API响应失败: ' + res.status);
          }

          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let fullText = "";
          let buffer = "";
          let messageElement = null;

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";

            for (const line of lines) {
              const trimLine = line.trim();
              if (!trimLine) continue;
              if (!trimLine.startsWith("data: ")) continue;

              const jsonStr = trimLine.replace(/^data: /, "");
              if (jsonStr === "[DONE]") continue;

              try {
                const data = JSON.parse(jsonStr);
                const content = data.choices?.[0]?.delta?.content || "";

                if (content) {
                  if (!messageElement) {
                    const div = document.createElement("div");
                    div.className = "ai-msg bot";
                    const p = document.createElement("p");
                    div.appendChild(p);
                    const timeDiv = document.createElement('div');
                    timeDiv.className = 'ai-msg-time';
                    const now = new Date();
                    timeDiv.textContent = now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0');
                    div.appendChild(timeDiv);
                    aiMessages.appendChild(div);
                    messageElement = p;
                    removeTypingIndicator();
                  }
                  fullText += content;
                  messageElement.innerHTML = parseMarkdown(fullText);
                  aiMessages.scrollTop = aiMessages.scrollHeight;
                }
              } catch (e) {}
            }
          }

          chatHistory.push({ role: "assistant", content: fullText });

        }).catch(function(err) {
          removeTypingIndicator();
          console.error("流式错误:", err);
          appendMessage(false, "连接失败，请稍后重试");
        });
      });
    }
  }
  
  // 初始化AI表单
  initAiForm();
})();

(function () {
  'use strict';
  var LAT = 35.12;
  var LON = 112.32;
  var forecastUrl =
    'https://api.open-meteo.com/v1/forecast?latitude=' +
    LAT +
    '&longitude=' +
    LON +
    '&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m' +
    '&daily=temperature_2m_max,temperature_2m_min,uv_index_max' +
    '&timezone=Asia%2FShanghai&forecast_days=1';
  var airUrl =
    'https://air-quality-api.open-meteo.com/v1/air-quality?latitude=' +
    LAT +
    '&longitude=' +
    LON +
    '&current=us_aqi&timezone=Asia%2FShanghai';

  function wmoDesc(code) {
    var m = {
      0: '晴',
      1: '晴',
      2: '多云',
      3: '阴',
      45: '雾',
      48: '雾',
      51: '小毛毛雨',
      53: '毛毛雨',
      55: '大毛毛雨',
      61: '小雨',
      63: '中雨',
      65: '大雨',
      71: '小雪',
      73: '中雪',
      75: '大雪',
      80: '阵雨',
      81: '强阵雨',
      82: '暴雨',
      95: '雷暴',
      96: '雷阵雨',
      99: '强雷暴'
    };
    return m[code] != null ? m[code] : '多云';
  }

  function aqiCn(us) {
    if (us == null || us === '') return '—';
    var u = Number(us);
    if (u <= 50) return '优';
    if (u <= 100) return '良';
    if (u <= 150) return '轻度污染';
    if (u <= 200) return '中度污染';
    return '重度及以上';
  }

  function uvCn(u) {
    if (u == null || u === '') return '—';
    var x = Number(u);
    if (x <= 2) return '最弱';
    if (x <= 5) return '弱';
    if (x <= 7) return '中等';
    if (x <= 10) return '强';
    return '很强';
  }

  function dressCn(t) {
    if (t == null) return '—';
    if (t < 5) return '寒冷';
    if (t < 12) return '较冷';
    if (t < 18) return '较舒适';
    if (t < 26) return '舒适';
    return '偏热';
  }

  function windCn(ms) {
    if (ms == null) return '—';
    var w = Number(ms);
    if (w <= 1.5) return '1–2级';
    if (w <= 5.4) return '2–3级';
    if (w <= 10.7) return '4–5级';
    return '6级及以上';
  }

  function weekdayCn() {
    var d = new Date();
    var names = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    return names[d.getDay()];
  }

  function iconSvgForCode(code) {
    var rain = [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99];
    var snow = [71, 73, 75];
    if (rain.indexOf(code) >= 0) {
      return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 14a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4"/><path d="M8 18v2M12 17v3M16 18v2"/></svg>';
    }
    if (snow.indexOf(code) >= 0) {
      return '<svg width="20" height="20" viewBox="0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><circle cx="12" cy="12" r="3"/></svg>';
    }
    if (code === 0 || code === 1) {
      return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2"/></svg>';
    }
    return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 14a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4"/></svg>';
  }

  var strip = document.getElementById('weather-strip');
  if (!strip) return;

  Promise.all([fetch(forecastUrl), fetch(airUrl)])
    .then(function (responses) {
      return Promise.all(responses.map(function (r) {
        return r.json();
      }));
    })
    .then(function (results) {
      var wx = results[0];
      var air = results[1];
      var cur = wx.current;
      var daily = wx.daily;
      var aqi = air.current && air.current.us_aqi;

      var code = cur.weather_code;
      var t = Math.round(cur.temperature_2m);
      var h = Math.round(cur.relative_humidity_2m);
      var wsp = cur.wind_speed_10m;
      var tmax = daily && daily.temperature_2m_max ? Math.round(daily.temperature_2m_max[0]) : '—';
      var tmin = daily && daily.temperature_2m_min ? Math.round(daily.temperature_2m_min[0]) : '—';
      var uv = daily && daily.uv_index_max ? daily.uv_index_max[0] : null;

      var main =
        t +
        '° ' +
        weekdayCn() +
        '，现在' +
        wmoDesc(code) +
        '，最高气温' +
        tmax +
        '°，最低气温' +
        tmin +
        '°，空气质量 (AQI)：' +
        aqiCn(aqi);

      var elMain = document.getElementById('weather-line-main');
      var elIco = document.getElementById('weather-ico-main');
      if (elMain) elMain.textContent = main;
      if (elIco) elIco.innerHTML = iconSvgForCode(code);

      var elUv = document.getElementById('weather-uv');
      var elDress = document.getElementById('weather-dress');
      var elWind = document.getElementById('weather-wind');
      var elHumid = document.getElementById('weather-humid');
      if (elUv) elUv.textContent = '紫外线指数：' + uvCn(uv);
      if (elDress) elDress.textContent = '穿衣指数：' + dressCn(cur.temperature_2m);
      if (elWind) elWind.textContent = '风力状况：' + windCn(wsp);
      if (elHumid) elHumid.textContent = '湿度：' + h + '%';
    })
    .catch(function () {
      var elMain = document.getElementById('weather-line-main');
      if (elMain) {
        elMain.textContent =
          '天气数据暂时无法获取，请稍后再试或点击右侧「更多天气」查看官方预报。';
      }
    });
})();