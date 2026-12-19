/* 玄樞閣 v23：六幕全螢幕沉浸劇情引擎（index.html / chat.html 共用） */
(function(){
'use strict';
var XS = window.XS;
var $ = function(s, r){ return (r||document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
var esc = function(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); };
var pad2 = function(n){ return (n < 10 ? '0' : '') + n; };

var ACTS = {
  1:'第一幕・緣起入閣',
  2:'第二幕・初見福伯',
  3:'第三幕・奉茶點題',
  4:'第四幕・鋪箋報生辰',
  5:'第五幕・撥盤問現況',
  6:'第六幕・起盤定局'
};
var TOPICS = [
  {k:'工作要不要換', t:'工作去留'},
  {k:'錢存不住', t:'財庫存不住'},
  {k:'感情穩不穩', t:'感情關係'},
  {k:'家裡的事', t:'家庭課題'},
  {k:'先看整體', t:'整體走勢'}
];
var FOCUS_ALIAS = {work:'工作要不要換', money:'錢存不住', love:'感情穩不穩', family:'家裡的事', all:'先看整體'};
var REL_OPTS = ['單身','交往中','已婚','離異'];
var JOB_OPTS = ['上班族','業務或自由接案','創業、企業主','待業、學生或家管'];
var QUICK_CITIES = ['台北市','新北市','桃園市','台中市','台南市','高雄市','吉隆坡','新加坡'];

var S = {
  act: 1,
  topic: '工作要不要換',
  custom: '',
  name: '',
  gender: '',
  y: 1994,
  m: 7,
  d: 18,
  birth_hour: '',
  birth_minute: '',
  unknown: false,
  city: '',
  relationship: '',
  occupation: '',
  occupation_note: '',
  note: ''
};

try{
  var prev = XS.get();
  if(prev && prev.y){
    if(prev.name && prev.name !== '你') S.name = prev.name;
    if(prev.gender) S.gender = prev.gender;
    if(prev.y) S.y = +prev.y;
    if(prev.m) S.m = +prev.m;
    if(prev.d) S.d = +prev.d;
    if(prev.unknown) S.unknown = true;
    else if(prev.hour && prev.hour.indexOf(':') > -1){
      var hm = prev.hour.split(':'); S.birth_hour = hm[0]; S.birth_minute = hm[1];
    }
    if(prev.city) S.city = prev.city;
    if(prev.relationship || prev.love) S.relationship = prev.relationship || prev.love;
    if(prev.occupation || prev.job) S.occupation = prev.occupation || prev.job;
    if(prev.occupation_note) S.occupation_note = prev.occupation_note;
    if(prev.focus) S.topic = prev.focus;
  }
}catch(e){}

function dust(){
  var box = $('#stDust'); if(!box) return;
  for(var i=0;i<16;i++){
    var d = document.createElement('i');
    d.style.left = (Math.random()*100).toFixed(1)+'%';
    var dur = 11 + Math.random()*10;
    d.style.animationDuration = dur.toFixed(1)+'s';
    d.style.animationDelay = (-Math.random()*dur).toFixed(1)+'s';
    d.style.setProperty('--dx', ((Math.random()-.5)*60).toFixed(0)+'px');
    var sz = (1.6+Math.random()*2.4).toFixed(1); d.style.width = d.style.height = sz+'px';
    box.appendChild(d);
  }
}
function setBg(n){
  $$('.st-bgimg').forEach(function(b){ b.classList.toggle('on', +b.dataset.bg === n); });
}
function setTop(act){
  $('#stAct').textContent = ACTS[act] || '';
  $$('#stProg i').forEach(function(i, k){ i.classList.toggle('on', k < act); });
  $('#stBack').hidden = act <= 1;
}
function narr(line, sub){
  return '<div class="st-narr"><img src="assets/img/v3_avatar.jpg" alt="福伯"><div class="st-narr-tx"><div class="st-narr-name">福伯</div><p class="st-narr-line">'+line+'</p>'+(sub?'<p class="st-narr-sub">'+sub+'</p>':'')+'</div></div>';
}

function show(act){
  S.act = act;
  $$('.st-scene').forEach(function(sc){
    var on = +sc.dataset.act === act;
    sc.classList.toggle('on', on);
    if(on) sc.scrollTop = 0;
  });
  setBg(act);
  setTop(act);
  ({1:render1, 2:render2, 3:render3, 4:render4, 5:render5, 6:render6})[act]();
}

/* 第 1 幕・緣起（這裡是哪裡＋為什麼來到這裡） */
function render1(){
  var el = $('.st-scene[data-act="1"] .st-inner');
  el.innerHTML =
    '<div class="st-storycard">' +
      '<div class="st-eyebrow">— 深夜巷尾・玄樞閣 —</div>' +
      '<h1 class="st-title">這盞燈，只為走到路口的人亮著</h1>' +
      '<p class="st-body">深夜巷尾，木門半掩。這裡是<b>「玄樞閣」</b>——當你反覆思考一件事卻拿不定主意時，推開這扇門，就是為了把眼前的迷霧徹底拆開。</p>' +
      '<div class="st-badge-row"><span class="st-pill">八字看清局勢</span><span class="st-pill">奇門開運找破口</span></div>' +
    '</div>' +
    '<button class="st-cta" id="stGo2">推開木門，走進書閣 →</button>';
  $('#stGo2').addEventListener('click', function(){ show(2); });
}

/* 第 2 幕・初見（他是誰：福伯登場） */
function render2(){
  var el = $('.st-scene[data-act="2"] .st-inner');
  el.innerHTML =
    '<div class="st-storycard">' +
      '<div class="st-eyebrow">— 閣主・福伯 —</div>' +
      '<h2 class="st-title">我是福伯，守著玄樞閣看盤三十餘年</h2>' +
      '<p class="st-body">外面算命只告訴你運好運壞，聽完還是不知道明天怎麼走。我看盤不只用八字替你看清局勢，更會結合<b>「奇門開運」</b>，直接指出你住處、辦公桌與流年裡能立刻借力的破口。</p>' +
    '</div>' +
    '<button class="st-cta" id="stGo3">入座，說說我現在卡住的事 →</button>';
  $('#stGo3').addEventListener('click', function(){ show(3); });
}

/* 第 3 幕・奉茶點題 */
function render3(){
  var el = $('.st-scene[data-act="3"] .st-inner');
  el.innerHTML = narr('先喝口熱茶，慢慢說。<br>今晚心裡最放不下的是哪一件事？') +
    '<div class="st-panel st-tags">' +
      TOPICS.slice(0,4).map(function(t){ return '<button class="st-tag'+(S.topic===t.k?' sel':'')+'" data-topic="'+t.k+'"><b>'+t.t+'</b></button>'; }).join('') +
      '<button class="st-tag wide'+(S.topic==='先看整體'?' sel':'')+'" data-topic="先看整體"><b>整體走勢</b></button>' +
      '<button class="st-write" id="stWriteBtn">親手寫下別的事 ›</button>' +
    '</div>';
  $$('[data-topic]', el).forEach(function(b){
    b.addEventListener('click', function(){
      S.topic = b.dataset.topic; S.custom = '';
      $$('[data-topic]', el).forEach(function(x){ x.classList.toggle('sel', x === b); });
      setTimeout(function(){ show(4); }, 260);
    });
  });
  $('#stWriteBtn').addEventListener('click', function(){
    this.outerHTML = '<div class="st-writeform"><input id="stCustom" maxlength="40" placeholder="一句話寫下你最放不下的事"><button id="stCustomGo">記下來</button></div>';
    var inp = $('#stCustom'); inp.focus();
    var done = function(){ var v = inp.value.trim(); if(!v) return; S.custom = v; S.topic = S.topic || '先看整體'; show(4); };
    $('#stCustomGo').addEventListener('click', done);
    inp.addEventListener('keydown', function(e){ if(e.key === 'Enter') done(); });
  });
}

/* 第 4 幕・鋪箋報生辰（基本資料上篇：姓名、性別、出生年月日、自填出生時間＋不知道勾選、自填出生地） */
function daysIn(y, m){ return new Date(y, m, 0).getDate(); }
function numOpts(from, to, sel, suffix){ var h=''; for(var i=from;i<=to;i++) h += '<option value="'+i+'"'+(i===sel?' selected':'')+'>'+i+suffix+'</option>'; return h; }
function render4(){
  var el = $('.st-scene[data-act="4"] .st-inner');
  el.innerHTML = narr('這件事我記下了。<br>先把你的姓名、生辰與出生地報給我，我替你落筆定四柱。') +
    '<div class="st-panel st-slip">' +
      '<div class="st-row"><span class="st-lab req">姓名</span><div class="st-fld"><input class="st-in" id="stName" maxlength="20" placeholder="請輸入你的姓名" value="'+esc(S.name)+'"></div></div>' +
      '<div class="st-row"><span class="st-lab req">性別</span><div class="st-fld st-seg"><button type="button" data-g="女" class="'+(S.gender==='女'?'sel':'')+'">女</button><button type="button" data-g="男" class="'+(S.gender==='男'?'sel':'')+'">男</button></div></div>' +
      '<div class="st-row"><span class="st-lab req">出生日</span><div class="st-fld st-tri">' +
        '<label class="st-sb"><select class="st-sel" id="stY" aria-label="出生年">'+numOpts(1940, 2026, S.y, ' 年')+'</select></label>' +
        '<label class="st-sb"><select class="st-sel" id="stM" aria-label="出生月">'+numOpts(1, 12, S.m, ' 月')+'</select></label>' +
        '<label class="st-sb"><select class="st-sel" id="stD" aria-label="出生日">'+numOpts(1, daysIn(S.y, S.m), S.d, ' 日')+'</select></label>' +
      '</div></div>' +
      '<div class="st-row top"><span class="st-lab">時間</span><div class="st-fld">' +
        '<div class="st-time-row">' +
          '<div class="st-time-box"><input class="st-in" id="stHr" type="number" inputmode="numeric" min="0" max="23" placeholder="0–23" value="'+esc(S.unknown?'':S.birth_hour)+'"'+(S.unknown?' disabled':'')+'><span>時</span></div>' +
          '<span class="st-colon">:</span>' +
          '<div class="st-time-box"><input class="st-in" id="stMin" type="number" inputmode="numeric" min="0" max="59" placeholder="0–59" value="'+esc(S.unknown?'':S.birth_minute)+'"'+(S.unknown?' disabled':'')+'><span>分</span></div>' +
        '</div>' +
        '<label class="st-chk"><input type="checkbox" id="stUnk"'+(S.unknown?' checked':'')+'><span>不知道出生時間</span></label>' +
        '<div class="st-unk-note" id="stUnkNote"'+(S.unknown?'':' hidden')+'>沒有時辰也能出書，日後查到時辰可免費補排重出一次。</div>' +
      '</div></div>' +
      '<div class="st-row top"><span class="st-lab req">出生地</span><div class="st-fld">' +
        '<input class="st-in" id="stCity" type="text" maxlength="30" placeholder="可自行輸入城市，例：台北市、吉隆坡" value="'+esc(S.city)+'">' +
        '<div class="st-chips">' + QUICK_CITIES.map(function(c){ return '<button type="button" class="st-chip'+(S.city===c?' sel':'')+'" data-c="'+c+'">'+c+'</button>'; }).join('') + '</div>' +
      '</div></div>' +
      '<div class="st-err" id="stErr4"></div>' +
    '</div>' +
    '<button class="st-cta" id="stNext4">落筆定四柱，進入下一幕 →</button>';

  var fixDays = function(){
    S.y = +$('#stY').value; S.m = +$('#stM').value;
    var max = daysIn(S.y, S.m); if(S.d > max) S.d = max;
    $('#stD').innerHTML = numOpts(1, max, S.d, ' 日');
  };
  $('#stY').addEventListener('change', fixDays);
  $('#stM').addEventListener('change', fixDays);
  $('#stD').addEventListener('change', function(){ S.d = +this.value; });
  $('#stName').addEventListener('input', function(){ S.name = this.value.trim(); $('#stErr4').textContent=''; });
  $$('[data-g]', el).forEach(function(b){ b.addEventListener('click', function(){
    S.gender = b.dataset.g; $('#stErr4').textContent='';
    $$('[data-g]', el).forEach(function(x){ x.classList.toggle('sel', x===b); });
  }); });
  $('#stHr').addEventListener('input', function(){ S.birth_hour = this.value.trim(); $('#stErr4').textContent=''; });
  $('#stMin').addEventListener('input', function(){ S.birth_minute = this.value.trim(); $('#stErr4').textContent=''; });
  $('#stUnk').addEventListener('change', function(){
    S.unknown = this.checked;
    $('#stHr').disabled = S.unknown;
    $('#stMin').disabled = S.unknown;
    if(S.unknown){ S.birth_hour=''; S.birth_minute=''; $('#stHr').value=''; $('#stMin').value=''; }
    $('#stUnkNote').hidden = !S.unknown;
    $('#stErr4').textContent='';
  });
  $('#stCity').addEventListener('input', function(){
    S.city = this.value.trim(); $('#stErr4').textContent='';
    $$('[data-c]', el).forEach(function(x){ x.classList.toggle('sel', x.dataset.c === S.city); });
  });
  $$('[data-c]', el).forEach(function(b){ b.addEventListener('click', function(){
    S.city = b.dataset.c; $('#stCity').value = S.city; $('#stErr4').textContent='';
    $$('[data-c]', el).forEach(function(x){ x.classList.toggle('sel', x === b); });
  }); });

  $('#stNext4').addEventListener('click', function(){
    S.name = $('#stName').value.trim();
    S.city = $('#stCity').value.trim();
    S.birth_hour = $('#stHr').value.trim();
    S.birth_minute = $('#stMin').value.trim();
    var err = '';
    if(!S.name) err = '請填姓名';
    else if(!S.gender) err = '請選性別';
    else if(!S.unknown){
      if(S.birth_hour === '' || S.birth_minute === '') err = '請填出生時和分，或勾選「不知道出生時間」';
      else if(+S.birth_hour < 0 || +S.birth_hour > 23 || +S.birth_minute < 0 || +S.birth_minute > 59) err = '出生時間請填 0–23 時、0–59 分';
    }
    if(!err && !S.city) err = '請填出生城市';
    if(err){ $('#stErr4').textContent = err; return; }
    show(5);
  });
}

/* 第 5 幕・撥盤問現況（基本資料下篇：感情狀態、工作職業＋職業補充） */
function render5(){
  var el = $('.st-scene[data-act="5"] .st-inner');
  el.innerHTML = narr('四柱落紙了，但同一副盤落在不同處境，走法完全不同。', '告訴我你的感情與工作現況，我把奇門開運的方位與解法對準你的生活。') +
    '<div class="st-panel">' +
      '<div class="st-subq req">感情狀態</div>' +
      '<div class="st-grid2">' + REL_OPTS.map(function(v){ return '<button type="button" class="st-opt'+(S.relationship===v?' sel':'')+'" data-rel="'+v+'">'+v+'</button>'; }).join('') + '</div>' +
      '<div class="st-subq req">工作職業</div>' +
      '<div class="st-grid2">' + JOB_OPTS.map(function(v){ return '<button type="button" class="st-opt'+(S.occupation===v?' sel':'')+'" data-job="'+v+'">'+v+'</button>'; }).join('') + '</div>' +
      '<input class="st-in" id="stJobNote" maxlength="30" placeholder="職業補充（可自行填寫，例如：科技業PM、餐飲店長）" value="'+esc(S.occupation_note)+'" style="margin-bottom:8px">' +
      '<input class="st-in" id="stNote" maxlength="60" placeholder="目前最卡關的一句話（選填）" value="'+esc(S.note)+'">' +
      '<div class="st-err" id="stErr5" style="margin-top:6px"></div>' +
    '</div>' +
    '<button class="st-cta" id="stCast">請福伯起八字與奇門盤 →</button>';

  $$('[data-rel]', el).forEach(function(b){ b.addEventListener('click', function(){
    S.relationship = b.dataset.rel; $('#stErr5').textContent='';
    $$('[data-rel]', el).forEach(function(x){ x.classList.toggle('sel', x===b); });
  }); });
  $$('[data-job]', el).forEach(function(b){ b.addEventListener('click', function(){
    S.occupation = b.dataset.job; $('#stErr5').textContent='';
    $$('[data-job]', el).forEach(function(x){ x.classList.toggle('sel', x===b); });
  }); });
  $('#stJobNote').addEventListener('input', function(){ S.occupation_note = this.value.trim(); });
  $('#stNote').addEventListener('input', function(){ S.note = this.value.trim(); });
  $('#stCast').addEventListener('click', function(){
    S.occupation_note = $('#stJobNote').value.trim();
    S.note = $('#stNote').value.trim();
    if(!S.relationship){ $('#stErr5').textContent = '請選感情狀態'; return; }
    if(!S.occupation){ $('#stErr5').textContent = '請選工作職業'; return; }
    cast();
  });
}

/* 起盤儀式（1.8 秒） */
function orderObj(){
  var hh = S.unknown ? '' : pad2(+S.birth_hour) + ':' + pad2(+S.birth_minute);
  return {
    name: S.name || '你',
    gender: S.gender || '女',
    y: S.y, m: S.m, d: S.d,
    birth_hour: S.unknown ? null : +S.birth_hour,
    birth_minute: S.unknown ? null : +S.birth_minute,
    hour: hh,
    hourLabel: S.unknown ? '待補時辰' : hh,
    unknown: S.unknown,
    city: S.city || '台北市',
    birth_city: S.city || '台北市',
    relationship: S.relationship || '單身',
    love: S.relationship || '單身',
    occupation: S.occupation || '上班族',
    job: S.occupation || '上班族',
    occupation_note: S.occupation_note || '',
    focus: S.topic || '工作要不要換',
    custom: S.custom || '',
    note: S.note || ''
  };
}
function cast(){
  var o = orderObj(); XS.save(o);
  var P = XS.chart(o).p;
  var rit = $('#stRitual');
  var labels = ['年柱','月柱','日主','時柱'];
  $('#stRitP').innerHTML = labels.map(function(l, i){
    var v = P[i] ? P[i].g + P[i].z : '待補';
    return '<div class="st-rit-c"><small>'+l+'</small><b>'+v+'</b></div>';
  }).join('');
  rit.classList.add('on');
  var cells = $$('.st-rit-c', rit);
  cells.forEach(function(c, i){ setTimeout(function(){ c.classList.add('lit'); }, 220 + i*260); });
  setTimeout(function(){ show(6); rit.classList.remove('on'); }, 1800);
  XS.track && XS.track('cast_start');
}

/* 第 6 幕・起盤定局 */
function render6(){
  var o = XS.getOrDemo();
  var C = XS.chart(o);
  var dm = XS.DM[C.dm] ? XS.DM[C.dm].slice(0,2) : C.p[2].g;
  var labels = ['年柱','月柱','日主','時柱'];
  var who = (o.name && o.name !== '你') ? o.name : '你';
  var timeDisp = o.unknown ? '待補時辰' : (o.hour || '待補時辰');
  var el = $('.st-scene[data-act="6"] .st-inner');
  el.innerHTML = narr('盤已起好。針對你的處境，盤裡有<b>三個非講透不可的轉折點</b>，還有一處今年最該借力的<b>奇門開運位</b>。') +
    '<div class="st-panel st-plate">' +
      '<div class="st-plate-k">玄樞閣・八字 × 奇門命牌</div>' +
      '<div class="st-plate-n">'+esc(who)+'的四柱（'+esc(o.gender||'女')+'命・日主 '+esc(dm)+'）</div>' +
      '<div class="st-plate-sub">'+o.y+'/'+o.m+'/'+o.d+'・'+esc(timeDisp)+'・'+esc(o.city||'台北市')+'・'+esc(o.relationship||o.love||'')+'・'+esc(o.occupation||o.job||'')+'</div>' +
      '<div class="st-pillars">' + labels.map(function(l, i){
        var v = C.p[i] ? C.p[i].g + C.p[i].z : '待補';
        return '<div class="st-pl'+(i===2?' dm':'')+'"><small>'+l+'</small><b>'+v+'</b></div>';
      }).join('') + '</div>' +
      '<div class="st-turns">' +
        '<div class="st-turn"><i>一</i><span>核心轉折點一・時機與籌碼</span><em>封</em></div>' +
        '<div class="st-turn"><i>二</i><span>核心轉折點二・盲點與卡關根源</span><em>封</em></div>' +
        '<div class="st-turn"><i>三</i><span>核心轉折點三・未來流年避坑節點</span><em>封</em></div>' +
        '<div class="st-turn qm"><i>門</i><span>今年專屬奇門開運方位與借力動作</span><em>封</em></div>' +
      '</div>' +
    '</div>' +
    '<button class="st-cta" id="stOffer">揭開三大轉折點與奇門開運命書方案 →</button>';
  $('#stOffer').addEventListener('click', function(){ location.href = 'preview.html'; });
}

/* 開場動畫 */
function endIntro(){
  var intro = $('#stIntro');
  if(!intro || intro.classList.contains('out')) { beginStory(); return; }
  var v = $('#stVideo'); try{ v.pause(); }catch(e){}
  intro.classList.add('out');
  beginStory();
  setTimeout(function(){ intro.classList.add('hide'); }, 950);
  try{ sessionStorage.setItem('xs23_intro', '1'); }catch(e){}
}
function beginStory(){
  document.body.classList.add('story-on');
  var a = 1;
  try{ var qa = new URLSearchParams(location.search).get('act'); if(qa) a = +qa; }catch(e){}
  if(a === 6 && !XS.get()) a = 1;
  show(a >= 1 && a <= 6 ? a : 1);
}
function setupIntro(){
  var intro = $('#stIntro');
  var isChat = /chat\.html$/.test(location.pathname);
  var q = new URLSearchParams(location.search);
  var f = q.get('focus'); if(f){ S.topic = FOCUS_ALIAS[f] || (XS.QQ[f] ? f : S.topic); }
  var skipIntro = isChat || q.get('intro') === '0' || q.get('act');
  if(skipIntro){ intro.classList.add('hide'); beginStory(); return; }
  var v = $('#stVideo');
  v.muted = true;
  var p = v.play(); if(p && p.catch) p.catch(function(){ intro.classList.add('ended'); });
  v.addEventListener('ended', function(){ intro.classList.add('ended'); setTimeout(function(){ endIntro(); }, 2000); });
  setTimeout(function(){ if(v.readyState === 0) intro.classList.add('ended'); }, 6000);
  $('#stSkip').addEventListener('click', endIntro);
  $('#stEnter').addEventListener('click', endIntro);
  $('#stSnd').addEventListener('click', function(){
    v.muted = !v.muted;
    this.innerHTML = v.muted ? SND_OFF : SND_ON;
    this.setAttribute('aria-label', v.muted ? '開啟聲音' : '關閉聲音');
    if(!v.muted){ var pp = v.play(); if(pp && pp.catch) pp.catch(function(){}); }
  });
}
var SND_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6M21 9l-5 6"/></svg>';
var SND_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';

document.addEventListener('DOMContentLoaded', function(){
  dust();
  $('#stSnd').innerHTML = SND_OFF;
  $('#stBack').addEventListener('click', function(){ if(S.act > 1) show(S.act - 1); });
  setupIntro();
});
})();
