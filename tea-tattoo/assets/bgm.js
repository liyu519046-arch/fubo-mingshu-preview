/* 玄樞閣・全站預設開啟背景配樂控制器（支援手機觸控自動解鎖與跨頁接續播放） */
(function(){
  if (window.XS_BGM) return;
  var scriptEl = document.currentScript;
  var baseUrl = '';
  if (scriptEl && scriptEl.src) {
    baseUrl = scriptEl.src.replace(/[^\/]+$/, '');
  } else {
    baseUrl = 'assets/';
  }
  var src = window.XS_BGM_SRC || (baseUrl + 'bgm_xuanshu.mp3');
  var KEY_MUTE = 'xs_bgm_muted';
  var KEY_TIME = 'xs_bgm_t';

  var muted = false;
  try { muted = sessionStorage.getItem(KEY_MUTE) === '1'; } catch(e) {}

  var audio = document.createElement('audio');
  audio.id = 'xsBgmAudio';
  audio.src = src;
  audio.loop = true;
  audio.preload = 'auto';
  audio.setAttribute('playsinline', '');
  audio.volume = 0.38;
  audio.muted = muted;

  var savedT = 0;
  try {
    var rawT = parseFloat(sessionStorage.getItem(KEY_TIME) || '0');
    if (!isNaN(rawT) && rawT > 0) savedT = rawT;
  } catch(e) {}

  var restored = false;
  function restoreTime(){
    if (restored) return;
    restored = true;
    try {
      if (savedT > 0 && audio.duration && isFinite(audio.duration)) {
        audio.currentTime = savedT % audio.duration;
      }
    } catch(e) {}
  }
  audio.addEventListener('loadedmetadata', restoreTime);

  function saveTime(){
    try {
      if (!isNaN(audio.currentTime) && audio.currentTime > 0) {
        sessionStorage.setItem(KEY_TIME, audio.currentTime.toFixed(2));
      }
    } catch(e) {}
  }
  setInterval(saveTime, 1000);
  window.addEventListener('pagehide', saveTime);
  window.addEventListener('beforeunload', saveTime);

  var buttons = [];
  function syncUI(){
    var playing = !muted && !audio.paused;
    buttons.forEach(function(btn){
      btn.classList.toggle('is-muted', muted);
      btn.classList.toggle('is-playing', playing);
      btn.setAttribute('aria-pressed', String(!muted));
      btn.setAttribute('aria-label', muted ? '開啟背景配樂' : '關閉背景配樂');
      var lbl = btn.querySelector('.xs-bgm-lbl');
      if (lbl) lbl.textContent = muted ? '靜音' : '配樂開';
    });
    // Sync intro sound button if present
    var introSnd = document.getElementById('stSnd');
    if (introSnd) {
      introSnd.classList.toggle('is-muted', muted);
      introSnd.setAttribute('aria-label', muted ? '開啟背景配樂' : '關閉背景配樂');
      introSnd.innerHTML = muted
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6M21 9l-5 6"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
    }
  }

  function tryPlay(){
    if (muted) return;
    audio.muted = false;
    try {
      var p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(function(){ syncUI(); }).catch(function(){ syncUI(); });
      }
    } catch(e) {}
  }

  function setMuted(next){
    muted = !!next;
    audio.muted = muted;
    try { sessionStorage.setItem(KEY_MUTE, muted ? '1' : '0'); } catch(e) {}
    if (muted) {
      try { audio.pause(); } catch(e) {}
    } else {
      tryPlay();
    }
    syncUI();
  }

  function toggle(){ setMuted(!muted); }

  audio.addEventListener('play', syncUI);
  audio.addEventListener('pause', syncUI);

  function onFirstGesture(e){
    // Do not auto-unmute if user clicked the mute toggle itself
    if (e && e.target && e.target.closest && (e.target.closest('.xs-bgm-btn') || e.target.closest('#stSnd'))) return;
    if (!muted && audio.paused) {
      tryPlay();
    }
  }
  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(function(evt){
    document.addEventListener(evt, onFirstGesture, { capture: true, passive: true });
  });

  function injectStyle(){
    if (document.getElementById('xsBgmStyle')) return;
    var st = document.createElement('style');
    st.id = 'xsBgmStyle';
    st.textContent =
      '.xs-bgm-btn{display:inline-flex;align-items:center;gap:5px;height:30px;padding:0 10px;border-radius:999px;' +
      'border:1px solid rgba(228,194,128,.34);background:rgba(16,12,9,.72);color:#F3DFB6;font-size:11.5px;font-weight:600;' +
      'letter-spacing:.04em;cursor:pointer;white-space:nowrap;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);' +
      'transition:border-color .2s,background .2s,opacity .2s;line-height:1}' +
      '.xs-bgm-btn.is-muted{border-color:rgba(228,194,128,.18);color:rgba(243,235,221,.56);background:rgba(14,11,8,.48)}' +
      '.xs-bgm-bars{display:inline-flex;align-items:flex-end;gap:2px;height:11px;width:11px}' +
      '.xs-bgm-bars i{display:block;width:2px;border-radius:2px;background:#E4C280;height:4px}' +
      '.xs-bgm-btn:not(.is-muted) .xs-bgm-bars i:nth-child(1){animation:xsBgmBar 1.1s ease-in-out infinite}' +
      '.xs-bgm-btn:not(.is-muted) .xs-bgm-bars i:nth-child(2){animation:xsBgmBar .85s ease-in-out .2s infinite}' +
      '.xs-bgm-btn:not(.is-muted) .xs-bgm-bars i:nth-child(3){animation:xsBgmBar 1.0s ease-in-out .38s infinite}' +
      '.xs-bgm-btn.is-muted .xs-bgm-bars i{background:rgba(243,235,221,.42);height:3px;animation:none}' +
      '@keyframes xsBgmBar{0%,100%{height:3px}50%{height:11px}}' +
      '.st-top-actions{justify-self:end;display:flex;align-items:center;gap:6px}' +
      '.st-top-actions .st-lookup{padding:6px 2px}' +
      '.of-header-in{gap:6px !important;padding:0 10px !important}' +'.of-header .of-back{width:28px !important;font-size:22px}' +'.of-header .bn,.of-header .lk{white-space:nowrap;font-size:14.5px}' +'.of-header .lk{font-size:12px;padding:4px 2px}' +'.of-header .xs-bgm-btn{height:27px;padding:0 8px;font-size:11px;gap:4px}' +'.xs-ver-link{display:inline-flex;align-items:center;height:27px;padding:0 8px;border-radius:999px;' +
      'border:1px solid rgba(228,194,128,.24);background:rgba(16,12,9,.58);color:#E8D3A8;font-size:11px;text-decoration:none;' +
      'white-space:nowrap;letter-spacing:.04em}';
    document.head.appendChild(st);
  }

  function makeBtn(){
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'xs-bgm-btn';
    b.innerHTML = '<span class="xs-bgm-bars" aria-hidden="true"><i></i><i></i><i></i></span><span class="xs-bgm-lbl">配樂開</span>';
    b.addEventListener('click', function(e){
      e.stopPropagation();
      toggle();
    });
    buttons.push(b);
    return b;
  }

  function mount(){
    injectStyle();
    if (!audio.parentNode && document.body) {
      audio.style.display = 'none';
      document.body.appendChild(audio);
    }

    var topRow = document.querySelector('.st-top-row');
    var ofHdr = document.querySelector('.of-header-in');
    if (topRow && !topRow.querySelector('.xs-bgm-btn')) {
      var lk = topRow.querySelector('.st-lookup');
      var wrap = document.createElement('div');
      wrap.className = 'st-top-actions';
      wrap.appendChild(makeBtn());
      if (lk) wrap.appendChild(lk);
      topRow.appendChild(wrap);
    } else if (ofHdr && !ofHdr.querySelector('.xs-bgm-btn')) {
      var lk2 = ofHdr.querySelector('.lk');
      var btn = makeBtn();
      if (lk2) ofHdr.insertBefore(btn, lk2);
      else ofHdr.appendChild(btn);
    } else if (!document.querySelector('.xs-bgm-btn') && document.body) {
      var fb = makeBtn();
      fb.style.position = 'fixed';
      fb.style.top = '12px';
      fb.style.right = '12px';
      fb.style.zIndex = '90';
      document.body.appendChild(fb);
    }

    // Bind intro sound button to unified BGM instead of video track
    var introSnd = document.getElementById('stSnd');
    if (introSnd && !introSnd.dataset.bgmBound) {
      introSnd.dataset.bgmBound = '1';
      var clone = introSnd.cloneNode(true);
      introSnd.parentNode.replaceChild(clone, introSnd);
      clone.addEventListener('click', function(e){
        e.stopPropagation();
        toggle();
      });
    }

    // Keep intro video strictly muted so it never clashes with unified BGM
    var vid = document.getElementById('stVideo');
    if (vid) {
      vid.muted = true;
      vid.defaultMuted = true;
    }

    syncUI();
    tryPlay();
  }

  window.XS_BGM = {
    audio: audio,
    isMuted: function(){ return muted; },
    setMuted: setMuted,
    toggle: toggle,
    ensurePlay: tryPlay
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
