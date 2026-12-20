/* 《一盞茶，定八門》開場影片控制：
   - 先嘗試有聲自動播放；被擋時顯示「輕觸開始」，一次輕觸即有聲播放
   - 開場期間背景配樂靜音暫停，影片結束或略過後才接上背景配樂（維持預設開啟）
   - 略過或播完後進入同風格第一幕劇情頁 */
(function(){
  var overlay = document.getElementById('teaIntro');
  if(!overlay) return;
  var v = document.getElementById('teaVideo');
  var startBtn = document.getElementById('teaStart');
  var skipBtn = document.getElementById('teaSkip');
  var q = new URLSearchParams(location.search);
  var hold = true, done = false;

  function bgmAudio(){ return window.XS_BGM && window.XS_BGM.audio; }
  function holdBgm(){
    if(!hold) return;
    var a = bgmAudio(); if(!a) return;
    a.volume = 0;
    if(!a.paused){ try{ a.pause(); }catch(e){} }
  }
  function releaseBgm(){
    hold = false;
    var a = bgmAudio(); if(!a) return;
    a.volume = 0.38;
    if(!window.XS_BGM.isMuted()) window.XS_BGM.ensurePlay();
  }
  ['play','playing','volumechange'].forEach(function(ev){
    document.addEventListener(ev, function(e){ if(hold && e.target && e.target.id === 'xsBgmAudio') holdBgm(); }, true);
  });
  setInterval(holdBgm, 200);

  function finish(){
    if(done) return;
    done = true;
    try{ v.pause(); }catch(e){}
    overlay.classList.add('out');
    setTimeout(function(){ overlay.classList.add('hide'); }, 950);
    releaseBgm();
    try{ sessionStorage.setItem('xs23_intro', '1'); }catch(e){}
  }

  if(q.get('intro') === '0' || q.get('act')){
    overlay.classList.add('hide');
    hold = false;
    setTimeout(function(){ var a = bgmAudio(); if(a) a.volume = 0.38; }, 0);
    return;
  }

  function showTap(){ if(!done) overlay.classList.add('need-tap'); }
  function startWithSound(){
    v.muted = false;
    var p = v.play();
    if(p && p.then){
      p.then(function(){ overlay.classList.remove('need-tap'); }).catch(function(){ showTap(); });
    }
  }
  function onTap(e){
    if(e) e.stopPropagation();
    if(!overlay.classList.contains('need-tap')) return;
    startWithSound();
  }
  startBtn.addEventListener('click', onTap);
  overlay.addEventListener('click', function(e){
    if(e.target.closest && e.target.closest('#teaSkip')) return;
    onTap();
  });
  skipBtn.addEventListener('click', function(e){ e.stopPropagation(); finish(); });
  v.addEventListener('ended', finish);
  v.addEventListener('playing', function(){ if(!v.muted) overlay.classList.remove('need-tap'); });

  v.muted = false;
  v.defaultMuted = false;
  startWithSound();
  // 若影片長時間無法載入，仍可略過進入劇情
})();
