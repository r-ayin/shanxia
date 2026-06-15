/**
 * cursor-fluid.js — David Whyte 水彩光标 + 流体效果组件
 *
 * 用法：
 *   <script src="cursor-fluid.js"></script>
 *   <script>CursorFluid.init()</script>
 *
 * 依赖文件（与 cursor-fluid.js 同目录）：
 *   app.js               — 原始 WebGL 引擎（Three.js + GSAP）
 *   cursor-fluid-min.css — 最小化光标 + 画布样式（5KB）
 *   wp-content/          — 纹理、字体、音效资产
 */
(function (global) {
  'use strict';

  // ── 自动探测脚本所在目录 ──────────────────────────────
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

  // ── 内部状态 ──────────────────────────────────────────
  var _root = null;   // 组件根节点
  var _ready = false;
  var _cfg = {
    watercolor : true,   // 水彩 WebGL 画布
    cursor     : true,   // 自定义光标
    fluid      : true,   // 墨水流体粒子
    leaves     : true,   // 树叶动画（与 watercolor 共用 canvas，可用 JS uniform 控制）
    background : null,   // null=原版水彩 | CSS 颜色 | 'url(...)' 图片
    hoverSelector: '[data-hover]',  // 触发光标 hover 状态的选择器
  };

  // ── DOM 注入 ──────────────────────────────────────────
  function _injectStubs() {
    // app.js 需要的 stub 元素（隐藏，不影响宿主页面布局）
    function stub(tag, id, component, extra) {
      if (document.getElementById(id)) return;
      var el = document.createElement(tag);
      el.id = id;
      if (component) el.setAttribute('data-component', component);
      el.style.cssText = 'display:none!important';
      if (extra) el.innerHTML = extra;
      document.body.insertBefore(el, document.body.firstChild);
    }
    stub('header', 'header', null,
      '<div class="banner"><div class="banner-text"></div></div>' +
      '<div class="logo"><a href="/"></a></div>' +
      '<div class="menu"></div><div class="cart"></div>' +
      '<button class="menu-mobile-btn"></button>');
    var header = document.getElementById('header');
    if (header) {
      header.className = 'with-banner';
      header.setAttribute('data-scroll-direction', '-1');
    }
    stub('div', 'menu-mobile', null, '<div class="cart"></div>');
    stub('div', 'loader', null, '');
    stub('footer', 'footer', null, '');
  }

  function _injectExperience() {
    var section = document.createElement('section');
    section.id = 'cf-root';
    section.className = 'page unsubscribed-page';
    section.setAttribute('data-component', 'WatercolorExperience');
    section.setAttribute('data-header', 'dark');
    // 组件本身 fixed，不占文档流
    section.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:1;';

    section.innerHTML =
      // 光标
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

      // Loader（隐藏）
      '<div class="loader-experience" data-fixed data-component="LoaderExperience" style="display:none">' +
        '<div class="center-wrapper"><div class="middle-w center">' +
        '<p class="loading-text center">Loading</p></div>' +
        '<p class="enter-description center"></p></div>' +
      '</div>' +

      // WebGL 画布
      '<canvas class="xp-canvas"></canvas>' +

      // 媒体资产（隐藏）
      '<div class="xp-assets" style="visibility:hidden;position:absolute;pointer-events:none">' +
        '<video class="xp-videoTexture-base" muted loop crossOrigin="anonymous" playsinline style="display:none"></video>' +
        '<video class="xp-videoTexture-over"  muted loop crossOrigin="anonymous" playsinline style="display:none"></video>' +
        '<audio class="loop-main"      preload="none" loop><source src="/wp-content/themes/davidwhyte/resources/assets/xp/sounds/loop-main.mp3"      type="audio/mpeg"></audio>' +
        '<audio class="loop-poem"      preload="none" loop><source src="/wp-content/themes/davidwhyte/resources/assets/xp/sounds/loop-poem.mp3"      type="audio/mpeg"></audio>' +
        '<audio class="loop-painting"  preload="none" loop><source src="/wp-content/themes/davidwhyte/resources/assets/xp/sounds/loop-painting.mp3"  type="audio/mpeg"></audio>' +
        '<audio class="over-cta-back"     preload="none"><source src="/wp-content/themes/davidwhyte/resources/assets/xp/sounds/over-cta-back.mp3"     type="audio/mpeg"></audio>' +
        '<audio class="over-cta-painting" preload="none"><source src="/wp-content/themes/davidwhyte/resources/assets/xp/sounds/over-cta-painting.mp3" type="audio/mpeg"></audio>' +
      '</div>' +

      // Experience section（最小 stub，UI 全隐藏）
      '<section class="xp-section" data-hover="2" style="position:absolute;inset:0;visibility:hidden;pointer-events:none">' +
        '<button class="xp-btn xp-fullpaint-btn"><span>Back</span></button>' +
        '<button class="xp-btn xp-poem-btn"><span>Back</span></button>' +
        '<div class="xp-text-w"><div class="xp-text-sizer">' +
          '<div class="xp-text" data-section="0"><div class="line-break"></div></div>' +
        '</div></div>' +
        '<button class="xp-scrollToExplore hidden"><span>Scroll to explore</span></button>' +
        '<div class="xp-fulltext"></div>' +
        '<div class="sound hidden is-off"></div>' +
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

    document.body.appendChild(section);
    return section;
  }

  // ── 加载器工具 ────────────────────────────────────────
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

  // ── 初始化后应用配置 ──────────────────────────────────
  function _applyConfig() {
    // 光标显隐
    var cursorEl = _root && _root.querySelector('.cursor-w');
    if (cursorEl) cursorEl.style.display = _cfg.cursor ? '' : 'none';

    // 水彩画布显隐
    var canvas = _root && _root.querySelector('.xp-canvas');
    if (canvas) canvas.style.display = _cfg.watercolor ? '' : 'none';

    // 自定义背景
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

    // 圆圈默认透明度（原版默认 10%，此处调整为 80%）
    var tick = setInterval(function () {
      var oc = document.querySelector('.cursor-w .out-circle');
      if (oc) { oc.style.opacity = '0.8'; clearInterval(tick); }
    }, 200);
    setTimeout(function () { clearInterval(tick); }, 10000);
  }

  // ── 公开 API ──────────────────────────────────────────
  var CursorFluid = {

    /**
     * 初始化组件
     * @param {object} opts
     * @param {boolean} [opts.watercolor=true]   水彩 WebGL 画布
     * @param {boolean} [opts.cursor=true]        自定义光标
     * @param {boolean} [opts.fluid=true]         墨水流体粒子
     * @param {string|null} [opts.background=null] 自定义背景：null | CSS颜色 | 图片URL
     * @param {string} [opts.hoverSelector='[data-hover]'] 触发 hover 的选择器
     */
    init: function (opts) {
      if (_ready) { console.warn('[CursorFluid] already initialized'); return this; }
      if (opts) {
        for (var k in opts) { if (opts.hasOwnProperty(k)) _cfg[k] = opts[k]; }
      }

      // body 类名（app.js 依赖）
      var body = document.body;
      body.classList.add('wp-singular', 'page-template', 'page-template-unsubscribed',
        'page-template-unsubscribed-php', 'page', 'page-id-558', 'wp-theme-davidwhyte',
        'theme-davidwhyte', 'woocommerce-no-js');
      if (!body.getAttribute('data-component')) {
        body.setAttribute('data-component', 'MobileResize');
      }

      // 注入 CSS（仅 5KB，不污染宿主样式）
      _loadCSS(_basePath + 'cursor-fluid-min.css');

      // 注入 DOM
      _injectStubs();
      _root = _injectExperience();

      // 加载引擎
      _loadScript(_basePath + 'app.js', function () {
        _ready = true;
        _applyConfig();
        var ev = new CustomEvent('cursorfluidy:ready');
        document.dispatchEvent(ev);
      });

      return this;
    },

    /**
     * 切换组件显示
     * @param {'watercolor'|'cursor'|'fluid'|'leaves'} name
     * @param {boolean} on
     */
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

    /**
     * 替换背景
     * @param {string|null} value  null=恢复水彩 | CSS颜色 '#1a1a2e' | 图片URL 'https://...'
     */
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

    /** 调节光标颜色 */
    setCursorColor: function (color) {
      var oc = document.querySelector('.cursor-w .out-circle');
      var ic = document.querySelector('.cursor-w .in-circle');
      if (oc) oc.style.stroke = color;
      if (ic) ic.style.fill = color;
      return this;
    },

    /** 调节流体粒子大小（1.0 = 默认） */
    setFluidSize: function (scale) {
      if (global.__pUniforms && global.__pUniforms.uParticleSize) {
        global.__pUniforms.uParticleSize.value = 1.35 * scale;
      }
      return this;
    },

    /** 调节流体影响范围（1.0 = 默认） */
    setFluidRange: function (scale) {
      global.__fluidRangeScale = scale;
      return this;
    },

    /** 等待引擎就绪后执行回调 */
    onReady: function (cb) {
      if (_ready) { cb(); return this; }
      document.addEventListener('cursorfluidy:ready', cb, { once: true });
      return this;
    },

    /** 获取当前配置快照 */
    getConfig: function () {
      return JSON.parse(JSON.stringify(_cfg));
    },
  };

  global.CursorFluid = CursorFluid;

})(window);
