/**
 * cursor-fluid.js — David Whyte 水彩光标 + 流体效果组件
 *
 * 依赖文件（与 cursor-fluid.js 同目录）：
 *   app.js               — 原始 WebGL 引擎（Three.js + GSAP）
 *   cursor-fluid-min.css — 最小化光标 + 画布样式（5KB）
 *   wp-content/          — 纹理、字体、音效资产
 */
(function (global) {
  'use strict';

  var _basePath = (function () {
    var scripts = document.getElementsByTagName('script');
    for (var i = scripts.length - 1; i >= 0; i--) {
      var src = scripts[i].src || '';
      if (src.indexOf('cursor-fluid.js') !== -1) {
        return src.replace(/cursor-fluid\.js[^/]*$/, '');
      }
    }
    return './';
  })();

  var _root = null;
  var _ready = false;
  var _cfg = {
    watercolor: true,
    cursor: true,
    fluid: true,
    leaves: true,
    background: null,
    hoverSelector: '[data-hover]',
  };

  function _injectStubs() {
    function stub(tag, id, component, extra) {
      if (document.getElementById(id)) return;
      var el = document.createElement(tag);
      el.id = id;
      if (component) el.setAttribute('data-component', component);
      el.style.cssText = 'display:none!important';
      if (extra) el.innerHTML = extra;
      document.body.insertBefore(el, document.body.firstChild);
    }

    // header stub — 严格匹配原站 DOM 结构
    stub('header', 'header', 'Header',
      '<div class="banner"><div class="banner-text"></div></div>' +
      '<div class="logo"><a href="/"></a></div>' +
      '<div class="menu"></div><div class="cart"></div>' +
      '<button class="menu-mobile-btn"></button>' +
      '<div class="home-pages"></div>' +
      '<div class="three-sundays-pages"></div>' +
      '<div class="companion-pages"></div>' +
      '<div class="account-pages"></div>' +
      '<div class="course-pages"></div>' +
      '<div class="cp-course-pages"></div>' +
      '<div class="cp-talks-pages"></div>' +
      '<div class="cp-films-pages"></div>');
    var header = document.getElementById('header');
    if (header) {
      header.className = 'with-banner';
      header.setAttribute('data-scroll-direction', '-1');
      header.setAttribute('data-component', 'Header');
    }

    stub('div', 'menu-mobile', 'MenuMobile', '<div class="cart"></div>');
    stub('div', 'loader', null, '');
    stub('footer', 'footer', null, '');
  }

  function _injectExperience() {
    // 创建与参考 demo 一致的包裹层
    var wrapper = document.createElement('div');
    wrapper.id = 'cf-wrapper';
    wrapper.className = 'constent lang-en_US';
    wrapper.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:1;';

    var section = document.createElement('section');
    section.id = 'cf-root';
    section.className = 'page unsubscribed-page';
    section.setAttribute('data-component', 'WatercolorExperience');
    section.setAttribute('data-header', 'dark');
    section.setAttribute('data-header-props', 'companion');

    section.innerHTML =
      '<div class="cursor-w hide-mobile hide-tablet loading" data-component="Cursor" data-fixed>' +
        '<svg class="cursor outer-circle" fill="none" viewBox="0 0 34 34" width="95" height="95">' +
          '<ellipse class="out-circle circle" rx="16" ry="16" cx="17" cy="17"/>' +
        '</svg>' +
        '<svg class="cursor inner-circle" fill="none" viewBox="0 0 34 34" width="95" height="95">' +
          '<ellipse class="in-circle circle" rx="1.2" ry="1.2" cx="17" cy="17" stroke-width="0"/>' +
          '<ellipse class="in-circle-down circle" rx="1.2" ry="1.2" cx="17" cy="17" stroke-width="0"/>' +
        '</svg>' +
        '<div class="hover-text"><p><span>查看文字</span></p></div>' +
      '</div>' +

      '<div class="loader-experience" data-fixed data-component="LoaderExperience">' +
        '<div class="center-wrapper"><div class="middle-w center">' +
        '<p class="loading-text center">Loading</p></div>' +
        '<p class="enter-description center"></p></div>' +
      '</div>' +

      '<canvas class="xp-canvas"></canvas>' +

      '<div class="xp-assets" style="visibility:hidden;position:absolute;pointer-events:none">' +
        '<video class="xp-videoTexture-base" muted loop crossOrigin="anonymous" playsinline style="display:none"></video>' +
        '<video class="xp-videoTexture-over"  muted loop crossOrigin="anonymous" playsinline style="display:none"></video>' +
        '<audio class="loop-main"      preload="none" loop><source src="./wp-content/themes/davidwhyte/resources/assets/xp/sounds/loop-main.mp3"      type="audio/mpeg"></audio>' +
        '<audio class="loop-poem"      preload="none" loop><source src="./wp-content/themes/davidwhyte/resources/assets/xp/sounds/loop-poem.mp3"      type="audio/mpeg"></audio>' +
        '<audio class="loop-painting"  preload="none" loop><source src="./wp-content/themes/davidwhyte/resources/assets/xp/sounds/loop-painting.mp3"  type="audio/mpeg"></audio>' +
        '<audio class="over-cta-back"     preload="none"><source src="./wp-content/themes/davidwhyte/resources/assets/xp/sounds/over-cta-back.mp3"     type="audio/mpeg"></audio>' +
        '<audio class="over-cta-painting" preload="none"><source src="./wp-content/themes/davidwhyte/resources/assets/xp/sounds/over-cta-painting.mp3" type="audio/mpeg"></audio>' +
      '</div>' +

      '<section class="xp-section" data-hover="2" style="display:none">' +
        '<button class="xp-btn xp-fullpaint-btn"><span>Back</span></button>' +
        '<button class="xp-btn xp-poem-btn"><span>Back</span></button>' +
        '<div class="xp-text-w" style="display:none"><div class="xp-text-sizer">' +
          '<div class="xp-text" data-section="0"><div class="line-break"></div></div>' +
        '</div></div>' +
        '<button class="xp-scrollToExplore hidden"><span>Scroll to explore</span></button>' +
        '<div class="xp-fulltext"></div>' +
        '<div class="sound hidden is-off"><div class="sound__container">' +
          '<svg viewBox="0 0 921.5 41.9"><path stroke="#000" fill="none" d="M0,0.5 c19.1,0,19.1,40.9,37.7,40.9"/></svg>' +
        '</div></div>' +
      '</section>' +

      '<section class="advantages-section" data-component="Advantages" style="display:none">' +
        '<div class="advantages-header"></div>' +
        '<div class="advantages-content">' +
          '<div class="a-title"></div>' +
          '<div class="a-cta-wrapper"></div>' +
          '<div class="gift-card"></div>' +
        '</div>' +
        '<div class="advantages-footer"><button class="xp-restart" type="button"></button></div>' +
      '</section>';

    wrapper.appendChild(section);
    document.body.appendChild(wrapper);
    _root = section;
    return section;
  }

  function _loadCSS(href) {
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = href;
    document.head.appendChild(l);
  }

  function _loadScript(src, cb) {
    var s = document.createElement('script');
    s.src = src;
    s.onload = cb || null;
    document.body.appendChild(s);
  }

  function _applyConfig() {
    var cursorEl = _root && _root.querySelector('.cursor-w');
    if (cursorEl) cursorEl.style.display = _cfg.cursor ? '' : 'none';

    var canvas = _root && _root.querySelector('.xp-canvas');
    if (canvas) canvas.style.display = _cfg.watercolor ? '' : 'none';

    if (_cfg.background !== null) {
      var bg = _cfg.background;
      if (bg.match(/^https?:\/\/|^\/|^\.\//)) {
        document.body.style.backgroundImage = 'url(' + bg + ')';
        document.body.style.backgroundSize = 'cover';
        document.body.style.backgroundPosition = 'center';
      } else {
        document.body.style.background = bg;
      }
    }

    var oc = document.querySelector('.cursor-w .out-circle');
    if (oc) {
      oc.style.opacity = '0.8';
    } else {
      var attempts = 0;
      var tick = setInterval(function () {
        attempts++;
        var el = document.querySelector('.cursor-w .out-circle');
        if (el) { el.style.opacity = '0.8'; clearInterval(tick); }
        if (attempts >= 25) clearInterval(tick);
      }, 200);
    }
  }

  var CursorFluid = {
    init: function (opts) {
      if (_ready) { console.warn('[CursorFluid] already initialized'); return this; }
      if (opts) {
        for (var k in opts) { if (opts.hasOwnProperty(k)) _cfg[k] = opts[k]; }
      }

      // body 类名严格匹配原站（app.js 依赖）
      var body = document.body;
      body.classList.add('wp-singular', 'page-template', 'page-template-unsubscribed',
        'page-template-unsubscribed-php', 'page', 'page-id-558',
        'wp-theme-davidwhyte', 'theme-davidwhyte', 'woocommerce-no-js');
      if (!body.getAttribute('data-component')) {
        body.setAttribute('data-component', 'MobileResize');
      }

      // LoaderExperience 的 display:none 已移除（改用 CSS opacity:0 隐藏），
      // 让加载动画正常完成并触发 start-watercolor-scene
      _loadCSS(_basePath + 'cursor-fluid-min.css');

      _injectStubs();
      _root = _injectExperience();

      _loadScript(_basePath + 'app.js', function () {
        _ready = true;
        _applyConfig();

        // app.js 的 LoaderExperience 组件依赖 GSAP loaderProgress 插件来
        // 触发 start-watercolor-scene 事件。在嵌入模式下该插件可能不可用，
        // 导致 canvas 始终 opacity:0。此处设置兜底：等待后强制激活。
        var forceAttempts = 0;
        var forceInterval = setInterval(function () {
          forceAttempts++;
          var canvas = _root && _root.querySelector('.xp-canvas');
          if (canvas && canvas.style.opacity === '0') {
            canvas.style.opacity = '1';
            canvas.style.willChange = '';
          }
          var cursorW = _root && _root.querySelector('.cursor-w');
          if (cursorW) cursorW.classList.remove('loading');
          if (forceAttempts >= 3 || !canvas || canvas.style.opacity !== '0') {
            clearInterval(forceInterval);
          }
        }, 2000);

        var ev = new CustomEvent('cursorfluidy:ready');
        document.dispatchEvent(ev);
      });

      return this;
    },

    toggle: function (name, on) {
      _cfg[name] = on;
      if (!_root) return this;
      if (name === 'cursor') {
        var el = _root.querySelector('.cursor-w');
        if (el) el.style.display = on ? '' : 'none';
      }
      if (name === 'watercolor' || name === 'fluid' || name === 'leaves') {
        var cv = _root.querySelector('.xp-canvas');
        if (cv) cv.style.display = on ? '' : 'none';
      }
      return this;
    },

    setBackground: function (value) {
      _cfg.background = value;
      if (value === null) {
        document.body.style.backgroundImage = '';
        document.body.style.background = '';
        this.toggle('watercolor', true);
      } else {
        this.toggle('watercolor', false);
        if (value.match(/^https?:\/\/|^\/|^\.\//)) {
          document.body.style.backgroundImage = 'url(' + value + ')';
          document.body.style.backgroundSize = 'cover';
          document.body.style.backgroundPosition = 'center';
        } else {
          document.body.style.background = value;
        }
      }
      return this;
    },

    setCursorColor: function (color) {
      var oc = document.querySelector('.cursor-w .out-circle');
      var ic = document.querySelector('.cursor-w .in-circle');
      if (oc) oc.style.stroke = color;
      if (ic) ic.style.fill = color;
      return this;
    },

    setFluidSize: function (scale) {
      if (global.__pUniforms && global.__pUniforms.uParticleSize) {
        global.__pUniforms.uParticleSize.value = 1.35 * scale;
      }
      return this;
    },

    setFluidRange: function (scale) {
      global.__fluidRangeScale = scale;
      return this;
    },

    onReady: function (cb) {
      if (_ready) { cb(); return this; }
      document.addEventListener('cursorfluidy:ready', cb, { once: true });
      return this;
    },

    getConfig: function () {
      return JSON.parse(JSON.stringify(_cfg));
    },
  };

  global.CursorFluid = CursorFluid;

})(window);
