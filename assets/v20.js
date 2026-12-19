/* 玄樞閣 v6 共用（沿用 v4 排盤；新增優惠狀態、底部抽屜、名詞小字典）：訂單暫存、排盤（含藏干）、截止日、複製 LINE ID、固定底欄 */
(function(){
var V=window.SITE_VARS||{};
var DEMO={name:'蔡宜蓁',gender:'女',y:1994,m:7,d:18,hour:'14:30',unknown:false,love:'交往中',job:'上班族',jobQ:'做得比拿得多',focus:'工作要不要換',pain:'分工',talk:'還沒談過',kind:'同事離職，工作都丟給我',until:'沒說，就一直做下去',city:'台北',email:'yizhen.tsai@example.com',orderNo:'2026121600001'};
var XS=window.XS={vars:V,DEMO:DEMO,
 get:function(){try{return JSON.parse(localStorage.getItem('xs4'))||null}catch(e){return null}},
 getOrDemo:function(){return this.get()||DEMO},
 save:function(o){localStorage.setItem('xs4',JSON.stringify(o))},
 track:function(n,p){(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:n},p||{}))}};
var G='甲乙丙丁戊己庚辛壬癸',Z='子丑寅卯辰巳午未申酉戌亥';
var GE=[0,0,1,1,2,2,3,3,4,4],ZE=[4,2,0,0,2,1,1,2,3,3,2,4],EN='木火土金水';
var HID=['癸','己癸辛','甲丙戊','乙','戊乙癸','丙庚戊','丁己','己丁乙','庚壬戊','辛','戊辛丁','壬甲'];
var JIE=[6,4,6,5,6,6,7,8,8,8,7,7];
function dnum(y,m,d){return Math.round((Date.UTC(y,m-1,d)-Date.UTC(1900,0,1))/864e5)}
XS.dayPillar=function(y,m,d){var i=((10+dnum(y,m,d))%60+60)%60;return {g:G[i%10],z:Z[i%12],gi:i%10,zi:i%12}};
XS.chart=function(o){
 var y=+o.y,m=+o.m,d=+o.d,yy=(m<2||(m==2&&d<4))?y-1:y;
 var ys=((yy-4)%10+10)%10,yb=((yy-4)%12+12)%12,mb=(d>=JIE[m-1])?m%12:(m-1+12)%12,ms=((ys%5)*2+2+((mb-2+12)%12))%10;
 var dp=XS.dayPillar(y,m,d),ds=dp.gi,db=dp.zi,P=[[ys,yb],[ms,mb],[ds,db]];
 if(!o.unknown&&o.hour){var h=+o.hour.split(':')[0],hb=Math.floor((h+1)/2)%12;P.push([((ds%5)*2+hb)%10,hb])}
 var cnt=[0,0,0,0,0];P.forEach(function(p){cnt[GE[p[0]]]++;cnt[ZE[p[1]]]++});
 return {p:P.map(function(p){return {g:G[p[0]],z:Z[p[1]],ge:EN[GE[p[0]]],ze:EN[ZE[p[1]]],zi:p[1]}}),dm:ds,dme:GE[ds],db:db,cnt:cnt,mb:mb,zod:'鼠牛虎兔龍蛇馬羊猴雞狗豬'[yb]};
};
/* 五行說明：只算 8 個字，偏少的若藏在地支裡要講清楚 */
XS.wxNote=function(C){var c=C.cnt,mx=c.indexOf(Math.max.apply(null,c)),mn=Math.min.apply(null,c);
 var s='八個字裡'+EN[mx]+'最多（'+c[mx]+' 個）。',weak=[],best=-1,bh=[];
 c.forEach(function(n,i){if(n!==mn||i===mx)return;weak.push(i);var hs=C.p.filter(function(p){return HID[p.zi].slice(0,2).split('').some(function(g){return GE[G.indexOf(g)]===i})}).map(function(p){return p.z}).filter(function(z,k,a){return a.indexOf(z)===k});
  if(hs.length>=2&&hs.length>bh.length){best=i;bh=hs}});
 var rest=weak.filter(function(i){return i!==best}).map(function(i){return EN[i]});
 if(best>=0)s+=EN[best]+'表面只有 '+c[best]+' 個，但'+bh.join('、')+'裡藏著'+EN[best]+'，不算弱'+(rest.length?'；':'。');
 if(rest.length)s+=rest.join('、')+'比較缺。';
 return s};
XS.rel=function(dme,e){return ['比劫','食傷','財','官殺','印'][(e-dme+5)%5]};
XS.EN=EN;XS.COL=['#5E8C55','#C8452D','#B08A3E','#8C8C8C','#3E6E8E'];
XS.fmtBirth=function(o){return o.y+'/'+o.m+'/'+o.d+(o.unknown?'・時辰未定':'・'+(o.hourLabel||o.hour))};
XS.short=function(n){n=n||'';return n.length>=3?n.slice(-2):n};
var END=new Date('2027-01-31T23:59:59+08:00').getTime();
function cd(){var d=Math.max(0,Math.ceil((END-Date.now())/864e5));document.querySelectorAll('[data-cd]').forEach(function(e){e.textContent=d})}
function fill(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,l=[];while(n=w.nextNode())if(/\{\{[^}]+\}\}/.test(n.nodeValue))l.push(n);
 l.forEach(function(t){t.nodeValue=t.nodeValue.replace(/\{\{([^}]+)\}\}/g,function(a,k){return (V[k]!==undefined&&V[k]!=='')?V[k]:'〔待補〕'})})}
XS.copy=function(b){var t=b.dataset.copy;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).catch(function(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove()}).finally(function(){var o=b.dataset.label||b.textContent;b.dataset.label=o;b.textContent='已複製 '+t;b.classList.add('done');XS.track('line_id_copy');setTimeout(function(){b.textContent=o;b.classList.remove('done')},2200)})};
document.addEventListener('DOMContentLoaded',function(){
 fill(document.body);cd();
 var st=document.querySelector('.sticky'),an=document.getElementById('heroCta');
 if(st&&an){var f=function(){st.classList.toggle('on',an.getBoundingClientRect().bottom<0)};addEventListener('scroll',f,{passive:true});f()}
 else if(st&&st.hasAttribute('data-always'))st.classList.add('on');
 document.querySelectorAll('[data-go]').forEach(function(b){b.addEventListener('click',function(){XS.track('begin_checkout',{from:b.dataset.from||''});location.href=b.dataset.go})});
 document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();XS.copy(b)})});
});
})();
/* ===== v5 新增 ===== */
(function(){
var XS=window.XS,EN=XS.EN;
XS.PRICE=990;XS.OFF=300;
XS.coupon=function(v){if(v!==undefined)localStorage.setItem('xs4_cp',v?'1':'');return localStorage.getItem('xs4_cp')==='1'};
if(new URLSearchParams(location.search).get('coupon')==='1')XS.coupon(true);
XS.pay=function(){return XS.PRICE-(XS.coupon()?XS.OFF:0)};
/* 日主一句話 */
XS.DM=['甲木，像大樹：直、要往上長，最怕被壓著','乙木，像藤蔓：柔、會繞路，找對支架就往上爬','丙火，像太陽：熱、亮、藏不住事','丁火，像燭火：細、暖，照得到身邊的人','戊土，像高山：穩、扛得住，動得慢','己土，像田土：包容、會照顧，也最會替人收尾','庚金，像刀斧：直、果斷，做事要有結果','辛金，像首飾：細、講究，在意被怎麼看','壬水，像江河：大、流動，閒不住','癸水，像雨露：細、敏感，觀察力強'];
XS.SEASON=function(mb){return ['冬天','冬天','春天','春天','春天','夏天','夏天','夏天','秋天','秋天','秋天','冬天'][mb]};
XS.weak=function(C){var d=C.dme,s=C.cnt[d]+C.cnt[(d+4)%5];return s*2<C.cnt.reduce(function(a,b){return a+b},0)};
XS.maxE=function(C){return C.cnt.indexOf(Math.max.apply(null,C.cnt))};
XS.QQ={'工作要不要換':'現在該不該換工作？','錢存不住':'錢為什麼存不住？','感情穩不穩':'這段感情穩不穩？','家裡的事':'家裡的事怎麼拿捏？','先看整體':'我這張盤，整體怎麼看？'};
/* 名詞小字典：點一下就看白話 */
XS.TERMS={'日主':'出生那一天的天干，代表你自己。整張盤都拿它當中心來看。','財':'日主去「管」的五行。白話是錢、事情、你要負責的東西。財多，事情和機會常自己找上門。','食傷':'日主「生出去」的五行：表達、作品、想表現的心。','官殺':'「管」日主的五行：規矩、上司、壓力，也是名分。','印':'「生」日主的五行：幫你的人、學習、安全感。','比劫':'跟日主同一種五行：朋友、同輩，也是競爭的人。','藏干':'地支裡面藏著的天干。表面看不到，但力量算數。','流年':'每一年的干支。2027 年是丁未年。','身弱':'幫你的五行比較少：事情多的時候要找人分工，一個人全扛會先累垮。','大運':'十年一換的運。命書封面會寫現在走哪一步、哪一天換下一步。'};
function sheet(html){var bg=document.getElementById('sbg'),sh=document.getElementById('sht');
 if(!bg){bg=document.createElement('div');bg.id='sbg';bg.className='sheet-bg';sh=document.createElement('div');sh.id='sht';sh.className='sheet';sh.setAttribute('role','dialog');document.body.appendChild(bg);document.body.appendChild(sh);bg.onclick=function(){XS.closeSheet()}}
 sh.innerHTML=html;requestAnimationFrame(function(){bg.classList.add('on');sh.classList.add('on')});
 sh.querySelectorAll('[data-close]').forEach(function(b){b.onclick=function(){XS.closeSheet()}})}
XS.sheet=sheet;
XS.closeSheet=function(){var bg=document.getElementById('sbg'),sh=document.getElementById('sht');if(bg){bg.classList.remove('on');sh.classList.remove('on')}};
XS.term=function(t){sheet('<h3>'+t+'</h3><p style="font-size:16px;color:var(--ink2)">'+(XS.TERMS[t]||'')+'</p><p class="t-cap mt16">完整命書書末有「福伯小字典」，看不懂的詞都查得到。</p><button class="btn sec mt16" data-close>知道了</button>')};
/* 價格與按鈕：全站同一套狀態 */
XS.renderPrice=function(){var cp=XS.coupon(),p=XS.pay();
 document.querySelectorAll('[data-buy]').forEach(function(b){b.textContent='購買完整命書・NT$'+p});
 document.querySelectorAll('[data-buynote]').forEach(function(e){e.innerHTML=cp?'<span class="save">已折抵 NT$300</span>':'加 LINE 可折 NT$300'});
 document.querySelectorAll('[data-price]').forEach(function(e){e.innerHTML=cp?'<span class="strike">NT$990</span> NT$'+p:'NT$'+p})};
document.addEventListener('DOMContentLoaded',function(){
 XS.renderPrice();
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-term]');if(b){e.preventDefault();XS.term(b.dataset.term)}});
 var bb=document.querySelector('.bbar'),an=document.getElementById('heroCta');
 if(bb){if(an&&!bb.hasAttribute('data-always')){var f=function(){bb.classList.toggle('on',an.getBoundingClientRect().bottom<0)};addEventListener('scroll',f,{passive:true});f()}else bb.classList.add('on')}
});
})();

/* ===== v6 新增：提示、收藏、舊翻閱功能已停用 ===== */
(function(){
var XS=window.XS;
XS.toast=function(t){var e=document.getElementById('toast');if(!e){e=document.createElement('div');e.id='toast';e.className='toast';document.body.appendChild(e)}e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove('on')},2600)};
var oc=XS.copy;XS.copy=function(b){oc(b);XS.toast(b.dataset.copy==='@xuanshuge'?'已複製，打開 LINE 搜尋貼上':'已複製')};
XS.copyText=function(t,msg){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).catch(function(){}).finally(function(){XS.toast(msg||'已複製')})};
XS.BOOK=[];
XS.viewer=function(){};
XS.notlike=function(ch){XS.sheet('<h3>資料沒錯，但內容不像你</h3><p class="t-sub">到官方 LINE 告訴玄樞閣：'+(ch?'「'+ch+'」裡':'哪一章、哪一段，')+'哪一點不像。客服時間內回覆你怎麼看。</p>'+(ch?'<button class="btn sec mt16" id="cpch">複製章名，貼到 LINE</button>':'')+'<button class="btn lineg mt8" data-copy="@xuanshuge">複製 ID @xuanshuge</button><button class="btn txt mt8" data-close style="width:100%">知道了</button>');var b=document.querySelector('#sht [data-copy]');b.onclick=function(e){XS.copy(b)};var c=document.getElementById('cpch');if(c)c.onclick=function(){XS.copyText(ch+'：我覺得不像的地方是','已複製章名，到 LINE 貼上再補一句')}};
document.addEventListener('click',function(e){var n=e.target.closest&&e.target.closest('[data-notlike]');if(n){e.preventDefault();XS.notlike(n.dataset.notlike)}var v=e.target.closest&&e.target.closest('[data-view]');if(v){e.preventDefault();XS.viewer(+v.dataset.view)}});
})();

/* ===== v7 新增：年份資料（陪讀共用）、五條路、價格單一化、領券抽屜、存成圖片 ===== */
(function(){
var XS=window.XS,G='甲乙丙丁戊己庚辛壬癸',Z='子丑寅卯辰巳午未申酉戌亥',GE=[0,0,1,1,2,2,3,3,4,4],ZE=[4,2,0,0,2,1,1,2,3,3,2,4];
var PLAIN={'比劫':'朋友同輩','食傷':'你的作品和表現','財':'錢和事情','官殺':'壓力和上司','印':'幫你的人'};
XS.PLAIN=PLAIN;
XS.fav=function(C){var d=C.dme;return XS.weak(C)?[d,(d+4)%5]:[(d+1)%5,(d+2)%5,(d+3)%5]};
XS.years=function(C,a,b){var f=XS.fav(C),r=[];for(var y=a;y<=b;y++){var gi=((y-4)%10+10)%10,zi=((y-4)%12+12)%12,s=(f.indexOf(GE[gi])>=0?1:0)+(f.indexOf(ZE[zi])>=0?1:0);r.push({y:y,gz:G[gi]+Z[zi],g:G[gi],z:Z[zi],s:s,rg:XS.rel(C.dme,GE[gi]),rz:XS.rel(C.dme,ZE[zi])})}return r};
var WK={'食傷':[['想表現、事情多','把作品整理給主管看，不急著跳'],['想法多、好發揮','把副業或作品拿出來試一次'],['作品被看見','適合投件、轉跑道']],
 '財':[['錢和事情一起來，最累','少接一件，身體先顧'],['錢進得來','談加薪、把存款帳戶設好'],['機會多、接得住','可以接大案、換更好的條件']],
 '官殺':[['壓力大','守住位置，不硬頂'],['壓力有人接','可以開始看外面、談職稱'],['位置被看見','爭取升遷或帶人的位置']],
 '印':[['想很多、動不了','進修一門課，不急著換'],['有人帶','跟著前輩學，準備下一步'],['有人提拔','換位置、進修最順的一年']],
 '比劫':[['同輩競爭多','分工寫清楚，不合資'],['朋友來找合作','小規模合作試一次'],['朋友幫得上','找可靠的人一起做']]};
var LV=[['吃力','h'],['平穩','m'],['順風','g']];
/* 一條色塊時間軸：只在轉折年寫一句，附干支依據 */
XS.timeline=function(C,a,b){a=a||2027;b=b||2032;var R=XS.years(C,a,b),bar='',notes='',prev=-1;
 R.forEach(function(r,i){bar+='<div class="y '+LV[r.s][1]+(r.s!==prev?' st':'')+'"><b>'+r.y+'</b><span>'+r.gz+'</span></div>';
  if(r.s!==prev){var end=i;while(end+1<R.length&&R[end+1].s===r.s)end++;var w=WK[r.rg][r.s];
   notes+='<li><span class="d '+LV[r.s][1]+'"></span><div><b>'+r.y+(end>i?'–'+R[end].y:'')+'・'+LV[r.s][0]+(end>i?'期':'')+'</b><p>'+r.y+' '+r.gz+'，'+r.g+'是'+PLAIN[r.rg]+'（'+r.rg+'）：'+w[0]+'。<b>'+w[1]+'。</b></p></div></li>'}
  prev=r.s});
 return '<div class="tl7">'+bar+'</div><div class="tl7lg"><span><i class="h"></i>吃力</span><span><i class="m"></i>平穩</span><span><i class="g"></i>順風</span></div><ul class="tl7n">'+notes+'</ul>'};
/* 五條路適合度：陪讀同一份 */
XS.FIVE=function(C){return XS.weak(C)?[['留在公司，先談清楚職位和分工',78,'有主管帶、團隊分工時，你的成績最容易被看見','幫你的木、水只有 3 個：有人分工補位，你不必一個人扛'],['把你會的事，整理成別人願意付費的服務',82,'把混亂的事整理成流程，是你最值錢的一段','土 3 個最多＝事情多；你擅長把多的事排出順序'],['接案，先開價',70,'可以接，但先把價目寫出來再開工','土是你的錢：案子會來，問題是不開價會白做'],['專案合夥、分潤',64,'可以談，分工和分法先寫清楚','年干甲木是同輩：合作多，也容易分走功勞'],['自己開店、重資產',38,'一個人扛資產最吃力，先別投入大筆錢','幫你的字少：店租、庫存全壓在你身上最累']]:[['留在公司，先談清楚職位和分工',70,'扛得住，但容易被綁住','幫你的字夠：在哪都撐得住，要小心被當成救火隊'],['把你會的事，整理成別人願意付費的服務',72,'說得清楚，作品累積快','你有表達的字：講出來就是作品'],['接案，先開價',80,'自己扛得住，單幹最適合','幫你的字夠：一個人接案不容易垮'],['專案合夥、分潤',74,'能帶人，分法先寫','扛得住，也帶得動人'],['自己開店、重資產',60,'扛得住，前提是現金流','身強扛得住，風險在現金流']]};
XS.PSTORY='結緣價 NT$990，加 LINE 領 300 元券＝NT$690';
XS.fiveLv=function(n){return n>=75?['優先考慮','a']:(n>=60?['可以發展','b']:['要多準備','c'])};
XS.five=function(C){return '<p class="fl8">依你的盤和你說的近況，分三級：<b class="a">優先考慮</b><b class="b">可以發展</b><b class="c">要多準備</b></p><div class="five9">'+XS.FIVE(C).map(function(r){var L=XS.fiveLv(r[1]);return '<div class="r"><div class="h"><b>'+r[0]+'</b><span class="lv8 '+L[1]+'">'+L[0]+'</span></div><p>'+r[2]+'</p><details class="why9"><summary>福伯為什麼這樣看</summary><p>'+r[3]+'</p></details></div>'}).join('')+'</div>'};
/* 回頭對過去：2022–2025 */
var MAIN=[9,5,0,1,4,2,3,5,6,7,4,8],TG={'比劫':['比肩','劫財'],'食傷':['食神','傷官'],'財':['偏財','正財'],'官殺':['七殺','正官'],'印':['偏印','正印']};
XS.tg=function(dm,g){var e=XS.rel([0,0,1,1,2,2,3,3,4,4][dm],[0,0,1,1,2,2,3,3,4,4][g]);return TG[e][(dm%2)===(g%2)?0:1]};
var PG={'正印':'有長輩或主管拉你一把，換到比較適合的位置','偏印':'學東西特別快，可能進修、考證照','比肩':'主見變強，想自己做主','劫財':'朋友同輩來找合作，錢也被分','食神':'作品和表現被看見，心情輕鬆','傷官':'想講、想表現，話容易說太直','正財':'收入變穩，責任也變多','偏財':'外快和機會多，花費也多','正官':'位置被提起，規矩變多','七殺':'壓力大、要求高，常加班'};
var PZ={'正印':'身邊有人照顧','偏印':'常想一個人靜一靜','比肩':'底氣比較足','劫財':'人情開銷多','食神':'吃喝玩樂的機會多','傷官':'跟上面的人有摩擦','正財':'錢進得來','偏財':'經手的錢多','正官':'被交付正式的責任','七殺':'被人盯得緊'};
XS.past=function(C){var dm='甲乙丙丁戊己庚辛壬癸'.indexOf(C.p[2].g);return '<div class="past7">'+XS.years(C,2022,2025).map(function(r){var a=XS.tg(dm,'甲乙丙丁戊己庚辛壬癸'.indexOf(r.g)),b=XS.tg(dm,MAIN['子丑寅卯辰巳午未申酉戌亥'.indexOf(r.z)]);return '<div class="r"><b>'+r.y+'<small>'+r.gz+'</small></b><p>'+PG[a]+'；'+PZ[b]+'。</p></div>'}).join('')+'</div>'};
/* 價格：全站同一個實付價。未領券時按鈕也寫券後價，點了先開領券抽屜 */
XS.renderPrice=function(){var cp=XS.coupon();
 document.querySelectorAll('[data-buy]').forEach(function(b){var t=b.dataset.buyLabel||'解鎖整本命書';b.innerHTML=t+'・NT$690';b.dataset.cp=cp?'1':''});
 document.querySelectorAll('[data-buynote]').forEach(function(e){e.innerHTML=cp?'<span class="save">已用 LINE 300 元券</span>':XS.PSTORY});
 document.querySelectorAll('[data-price]').forEach(function(e){e.innerHTML=cp?'<span class="strike">NT$990</span> NT$690':'NT$690'})};
XS.cpnSheet=function(href){XS.sheet('<h3>先領 NT$300 結緣券</h3><p class="t-sub">加官方 LINE 就會收到券碼，貼回結帳頁，應付 NT$690。</p><button class="btn lineg big mt16" data-copy="@xuanshuge">複製 ID @xuanshuge</button><p class="t-cap mt8" style="text-align:center">複製後打開 LINE → 加入好友 → 搜尋 ID 貼上</p><div class="inrow mt16"><input id="cpc" placeholder="已經有券碼？貼在這裡" aria-label="券碼"><button class="btn sec" id="cpa" style="width:auto;padding:0 16px">套用</button></div><a class="btn txt mt8" href="'+(href||'pay.html')+'" style="width:100%">不領券，直接以 NT$990 購買</a><details class="mt8"><summary class="t-cap" style="text-align:center">用電腦看？改掃 QR 碼</summary><img src="assets/img/line_qr.png" alt="官方 LINE QR 碼" style="width:160px;display:block;margin:8px auto"></details><div class="line-slot" data-slot="line-oneclick"></div>');
 var b=document.querySelector('#sht [data-copy]');if(b)b.onclick=function(){XS.copy(b)};
 document.getElementById('cpa').onclick=function(){if(document.getElementById('cpc').value.trim()){XS.coupon(true);XS.renderPrice();XS.closeSheet();XS.toast('已折抵 NT$300，應付 NT$690');setTimeout(function(){location.href=(href||'pay.html')},700)}}};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-buy]');if(b&&!XS.coupon()){e.preventDefault();XS.track('cpn_sheet');XS.cpnSheet(b.getAttribute('href'))}},true);
/* 存成圖片：9:16 分享圖（一句話＋福伯頭像） */
XS.share=function(o){var W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d'),F='"Noto Sans TC","Noto Sans CJK TC",sans-serif';
 function wrap(t,max){var lines=[],l='';for(var i=0;i<t.length;i++){l+=t[i];if(x.measureText(l).width>max||/[。；！？]/.test(t[i])&&x.measureText(l).width>max*0.45){lines.push(l);l=''}}if(l)lines.push(l);return lines}
 function draw(lg){x.fillStyle='#D7341B';x.fillRect(0,0,W,H);
  x.textAlign='left';x.fillStyle='#fff';x.font='800 42px '+F;x.fillText(o.tag||'福伯看這件事',96,250);x.fillRect(96,286,96,8);
  var t=(o.text||'').replace(/\s+/g,''),fs=t.length<=30?112:(t.length<=60?92:76),ls;x.font='900 '+fs+'px '+F;ls=wrap(t,W-192);
  if(ls.length>1&&ls[ls.length-1].length<=2){var pv=ls[ls.length-2];ls[ls.length-1]=pv.slice(-2)+ls[ls.length-1];ls[ls.length-2]=pv.slice(0,-2)}
  ls=ls.slice(0,10);var lh=fs*1.34,bh=ls.length*lh+90,y0=Math.max(420,(360+(H-360))/2-bh/2+fs);
  ls.forEach(function(s,i){x.fillText(s,96,y0+i*lh)});
  var yb=y0+(ls.length-1)*lh+90;x.fillRect(96,yb-44,60,4);x.font='500 38px '+F;x.fillStyle='rgba(255,255,255,.9)';x.fillText(o.src||'',96,yb+10);
  x.fillStyle='#fff';x.fillRect(0,H-360,W,360);
  if(lg){x.save();x.beginPath();x.arc(96+70,H-180,70,0,7);x.clip();x.drawImage(lg,96,H-250,140,140);x.restore()}
  x.fillStyle='#111';x.font='900 52px '+F;x.fillText('玄樞閣・玄樞閣完整命書',lg?276:96,H-200);x.fillStyle='#555';x.font='500 36px '+F;x.fillText('3 分鐘免費看你的八字・LINE @xuanshuge',lg?276:96,H-135);
  c.toBlob(function(bl){var u=URL.createObjectURL(bl),file;try{file=new File([bl],'福伯看這件事.png',{type:'image/png'})}catch(e){}
   XS.sheet('<h3>存成圖片</h3><img class="shr" src="'+u+'" alt="分享圖 9:16"><div class="acts mt16"><button class="btn ig" id="shrGo">分享到 IG／LINE</button><a class="btn sec" href="'+u+'" download="福伯看這件事.png">下載圖片</a></div><p class="t-cap mt8" style="text-align:center">9:16 限動尺寸，手機也可以長按圖片存到相簿</p><button class="btn txt mt8" data-close style="width:100%">關閉</button>');
   var g=document.getElementById('shrGo');if(g)g.onclick=function(){if(file&&navigator.canShare&&navigator.canShare({files:[file]})){navigator.share({files:[file]}).catch(function(){})}else{var a=document.createElement('a');a.href=u;a.download='福伯看這件事.png';document.body.appendChild(a);a.click();a.remove();XS.toast&&XS.toast('已存下圖片，打開 IG 或 LINE 選這張')}}},'image/png')}
 var go=function(){var lg=new Image();lg.onload=function(){draw(lg)};lg.onerror=function(){draw(null)};lg.src='assets/img/logo_official.png'};
 (document.fonts&&document.fonts.ready?document.fonts.ready.then(go):go())};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-share]');if(b){e.preventDefault();XS.share({text:b.dataset.share,src:b.dataset.src,tag:b.dataset.tag,big:b.dataset.big})}});
})();

/* ===== v10 ===== */
(function(){var XS=window.XS,G='甲乙丙丁戊己庚辛壬癸';
var F0=XS.FIVE;XS.FIVE=function(C){var N=['留在公司，先談清楚職位和分工','把你會的事，整理成別人願意付費的服務','接案，先把價目開出來','跟人合作、分潤','自己開店、壓大筆資金'];return F0(C).map(function(x,i){x=x.slice();x[0]=N[i];return x})};
var YP={'食神':['作品年','把做過的事整理成作品集，挑一件最有數字的給主管看','別在這一年一口氣換跑道，先把手上的做出名堂'],'傷官':['想法年','把想改的做法寫成一頁提案，用數字講','別在會議上當場頂主管，意見會後一對一講'],'正財':['加薪年','把多做的事換成固定的錢：談津貼、調薪，寫進合約或信件','先別為了錢接第二份工作'],'偏財':['試水溫年','接一個短期專案或兼差，算清楚實際時薪','先別投入大筆錢開店或合夥'],'正官':['名分年','爭取一個寫得出來的職稱，或正式負責的範圍','考核前別提離職，名分拿到再說'],'七殺':['硬仗年','接下最難的那件事，但先談好人手和期限','壓力最大的幾個月，先不做換工作這種大決定'],'正印':['貴人年','找願意帶你的人；報名進修或考一張證照','有人提拔就接，別因為不好意思推掉'],'偏印':['充電年','學一門新技能，下班固定兩晚','別想太久，看準了三個月內決定'],'比肩':['合作年','找同輩一起做一個小專案','分工和名字先寫清楚'],'劫財':['守成年','顧好手上的位置和存款','別借錢給同事朋友，也別替人作保']};
var ADJ=['公司願意調分工或加給，就把這一年做滿；連談都不能談，先投履歷，拿到下一份才走。','外面有人主動找你，可以去談；條件差不多就不急著走。','有升遷或更好的位置出現，這一年最適合動。'];
XS.yearPlan=function(C,a,b){var dm=G.indexOf(C.p[2].g);return XS.years(C,a,b).map(function(r){var t=XS.tg(dm,G.indexOf(r.g)),p=YP[t]||YP['比肩'];return {y:r.y,gz:r.gz,s:r.s,lv:['吃力','平穩','順風'][r.s],c:['h','m','g'][r.s],tg:t,th:p[0],d:p[1],w:p[2],a:ADJ[r.s]}})};
XS.yearPlanHTML=function(C,a,b,o){o=o||{};return '<div class="yp10">'+XS.yearPlan(C,a,b).map(function(r,i){var lk=o.lockFrom!==undefined&&i>=o.lockFrom;return '<details class="yr10'+(lk?' lk10':'')+'"'+(i===0&&o.open?' open':'')+'><summary><span class="y">'+r.y+'</span><span class="gz">'+r.gz+'</span><span class="th">'+r.th+'</span><span class="lv '+r.c+'">'+r.lv+'</span></summary>'+(lk?'':'<dl><dt>這一年優先做</dt><dd>'+r.d+'</dd><dt>先緩一緩</dt><dd>'+r.w+'</dd><dt>出現什麼情況再調整</dt><dd>'+r.a+'</dd></dl><p class="src10">'+r.gz+'年，'+r.g0+'</p>')+'</details>'}).join('').replace(/<p class="src10">[^<]*<\/p>/g,'')+'</div>'};
XS.PAIN={'薪水':'待遇','分工':'分工','職稱':'名分','跟主管的相處':'相處'};
XS.script=function(pain){var k=XS.PAIN[pain]||'分工',head='「主管，想跟你約 20 分鐘。過去三個月我多接了＿＿和＿＿，結果是＿＿（寫數字）。';
 return {k:k,t:{'待遇':head+'我想談的是待遇：這些工作如果之後都由我負責，希望能調整津貼或薪水。你覺得怎麼做比較可行？」','分工':head+'我想談的是分工：這幾件事如果要繼續由我做，原本的＿＿能不能交給別人，或是一起排優先順序？」','名分':head+'我想談的是名分：我現在實際負責＿＿，希望職稱或負責範圍能寫清楚，考核也照這個算。」','相處':'「主管，想約 20 分鐘，對一下我們的做事方式。最近幾次＿＿，我想知道你最在意的是什麼，我回報時怎麼做比較好？」'}[k]}};
XS.toolsHTML=function(O){var sv={};try{sv=JSON.parse(localStorage.getItem('xs10_tool')||'{}')}catch(e){}
 var pain=O.pain||'分工',sc=XS.script(pain);
 var t1='<div class="tool10" id="tool1"><div class="tt"><span class="no">1</span><b>工作成果整理表</b><span class="st" data-st="1">'+(sv.f?'已存':'')+'</span></div><p class="t-cap">每一列寫一件多接的事；填完會存在這支手機。</p><table class="tf10"><tr><th>多接的工作</th><th>具體成果</th><th>想換到的條件</th></tr>'+[0,1,2].map(function(i){return '<tr>'+[0,1,2].map(function(j){var id='f'+i+j;return '<td><input data-f="'+id+'" value="'+((sv.v||{})[id]||'')+'" placeholder="'+(i===0?['例：新人帶訓','例：三人提早上手','例：帶人津貼'][j]:'')+'" aria-label="第'+(i+1)+'列"></td>'}).join('')+'</tr>'}).join('')+'</table></div>';
 var t2='<div class="tool10" id="tool2"><div class="tt"><span class="no">2</span><b>主管溝通稿</b></div><p class="t-cap">先選你這次要談的，稿子跟著換。</p><div class="seg10" role="tablist">'+['薪水','分工','職稱','跟主管的相處'].map(function(p){return '<button type="button" role="tab" data-pain="'+p+'"'+(p===pain?' class="on" aria-selected="true"':'')+'>'+(p==='跟主管的相處'?'相處':p)+'</button>'}).join('')+'</div><blockquote class="sc10" id="scT">'+sc.t+'</blockquote><button type="button" class="lnk10" id="scC">複製溝通稿</button></div>';
 var A=['主管願意排時間談，給了具體時間點','分工或待遇至少有一項動了','你在這裡還學得到東西'],B=['談了兩次，只得到「再看看」','多做的事變成理所當然','身體或情緒已經撐不住'];
 var t3='<div class="tool10" id="tool3"><div class="tt"><span class="no">3</span><b>三個月去留判斷表</b></div><p class="t-cap">談完三個月，勾一勾。</p><div class="jg10"><div><h4>值得繼續談</h4>'+A.map(function(x,i){return '<label><input type="checkbox" data-j="a'+i+'"'+((sv.j||{})['a'+i]?' checked':'')+'>'+x+'</label>'}).join('')+'</div><div><h4>開始找下一份</h4>'+B.map(function(x,i){return '<label><input type="checkbox" data-j="b'+i+'"'+((sv.j||{})['b'+i]?' checked':'')+'>'+x+'</label>'}).join('')+'</div></div><p class="jr10" id="jr"></p></div>';
 return t1+t2+t3};
XS.bindTools=function(root){root=root||document;var sv={};try{sv=JSON.parse(localStorage.getItem('xs10_tool')||'{}')}catch(e){}sv.v=sv.v||{};sv.j=sv.j||{};
 function save(){localStorage.setItem('xs10_tool',JSON.stringify(sv))}
 root.querySelectorAll('[data-f]').forEach(function(i){i.addEventListener('input',function(){sv.v[i.dataset.f]=i.value;sv.f=1;save();var s=root.querySelector('[data-st="1"]');if(s){s.textContent='已存';s.classList.add('on')}})});
 root.querySelectorAll('[data-pain]').forEach(function(b){b.onclick=function(){root.querySelectorAll('[data-pain]').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});var e=root.querySelector('#scT');e.classList.remove('in');void e.offsetWidth;e.textContent=XS.script(b.dataset.pain).t;e.classList.add('in')}});
 var c=root.querySelector('#scC');if(c)c.onclick=function(){XS.copyText(root.querySelector('#scT').textContent,'已複製溝通稿');try{var s13=JSON.parse(localStorage.getItem('xs10_tool')||'{}');s13.copied=1;localStorage.setItem('xs10_tool',JSON.stringify(s13))}catch(e){}c.textContent='已複製 ✓';setTimeout(function(){c.textContent='複製溝通稿'},1800)};
 function jr(){var a=0,b=0;root.querySelectorAll('[data-j]').forEach(function(x){if(x.checked){x.dataset.j[0]==='a'?a++:b++}});var e=root.querySelector('#jr');if(e)e.innerHTML=a+b===0?'還沒勾。':(b>a?'<b>開始找下一份</b>：更新履歷，但拿到下一份再走。':(a>b?'<b>值得繼續談</b>：下個月再約一次，把結果寫下來。':'<b>兩邊一樣多</b>：再談一次，這次帶上整理表。'))}
 root.querySelectorAll('[data-j]').forEach(function(x){x.onchange=function(){sv.j[x.dataset.j]=x.checked;save();jr()}});jr()};
/* 購買區：領券狀態放進購買按鈕 */
XS.buyHTML=function(o){o=o||{};var cp=XS.coupon();
 return '<div class="buy10'+(cp?' ok':'')+'"><div class="bl"><span class="k">'+(cp?'300 元優惠已套用':'結緣價 NT$990，加 LINE 領 300 元券＝NT$690')+'</span><span class="p">'+(cp?'<s>NT$990</s> NT$690':'NT$690<small>領券後</small>')+'</span></div>'+
 (cp?'<a class="btn" href="'+(o.href||'pay.html')+'" data-buy data-buy-label="解鎖整本命書">解鎖整本命書・NT$690</a>':'<button type="button" class="btn" data-getcp>加 LINE 領 300 元券，再解鎖</button><a class="lnk10 c" href="'+(o.href||'pay.html')+'" data-nocp>不領券，NT$990 直接買</a>')+'</div>'};
var RP0=XS.renderPrice;XS.renderPrice=function(){RP0();if(!XS.coupon())document.querySelectorAll('[data-buy]').forEach(function(b){b.innerHTML='加 LINE 領券後 NT$690'})};
XS.renderBuy=function(){document.querySelectorAll('[data-buybox]').forEach(function(e){e.innerHTML=XS.buyHTML({href:e.dataset.href})});XS.renderPrice&&XS.renderPrice()};
XS.cpnSheet=function(href){XS.sheet('<h3>領 300 元券</h3><ol class="cps10"><li><b>加官方 LINE 好友</b><span>LINE 搜尋 ID，或用另一支手機掃 QR 碼</span></li><li><b>收到券碼</b><span>加好友後官方帳號會傳給你</span></li><li><b>貼回這裡</b><span>套用後，按鈕會變成 NT$690</span></li></ol><div class="idrow10"><span>@xuanshuge</span><button class="btn lineg sm" data-copy="@xuanshuge">複製 ID</button></div><details class="mt8"><summary class="t-cap" style="text-align:center">改掃 QR 碼</summary><img src="assets/img/line_qr.png" alt="官方 LINE QR 碼" style="width:160px;display:block;margin:8px auto"></details><div class="line-slot" data-slot="line-oneclick"></div><div class="inrow mt16"><input id="cpc" placeholder="貼上券碼" aria-label="券碼"><button class="btn sec" id="cpa" style="width:auto;padding:0 18px">套用</button></div><p class="t-cap mt8" id="cperr" style="min-height:20px"></p><p class="t-cap" style="text-align:center">離開去 LINE 也沒關係，回來時資料都還在。</p>');
 var b=document.querySelector('#sht [data-copy]');b.onclick=function(){XS.copy(b)};
 var go=document.getElementById('cpa'),inp=document.getElementById('cpc');
 go.onclick=function(){if(!inp.value.trim()){document.getElementById('cperr').textContent='先貼上券碼';inp.focus();return}go.disabled=true;go.textContent='套用中…';setTimeout(function(){XS.coupon(true);XS.closeSheet();XS.renderBuy();XS.toast('300 元優惠已套用，應付 NT$690');if(!document.querySelector('[data-buybox]'))location.href=(href||'pay.html')},600)}};
document.addEventListener('click',function(e){var g=e.target.closest&&e.target.closest('[data-getcp]');if(g){e.preventDefault();XS.cpnSheet(g.dataset.href)}
 var n=e.target.closest&&e.target.closest('[data-nocp]');if(n){e.stopPropagation()}},true);
document.addEventListener('DOMContentLoaded',function(){XS.renderBuy()});
/* Apple Pay 按鈕（Safari 用官方 -apple-pay-button；其他瀏覽器用同樣規格的黑底按鈕） */
XS.APPLE='<svg viewBox="0 0 17 20" width="15" height="18" aria-hidden="true"><path fill="#fff" d="M14.1 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9C3.6 4.8 2 5.8 1.1 7.4c-1.8 3.2-.5 7.9 1.3 10.4.9 1.3 1.9 2.7 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.6 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.3zM11.6 3c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z"/></svg>';
XS.apayHTML=function(href){return '<a class="apay10" href="'+href+'" id="ap8" lang="zh-TW" aria-label="使用 Apple Pay 購買"><span class="fb">使用 '+XS.APPLE+'<b>Pay</b> 購買</span></a>'};
})();

/* ===== v11 ===== */
(function(){var XS=window.XS;
XS.TALK={'還沒談過':{a:'辭呈先放著。你現在最該弄清楚的，是那些多出來的工作，到底該算誰的。還沒談過，就先談一次再說。',adv:'先約主管 20 分鐘，把多接的事攤開來講。談之前想好你要哪一樣：錢、職稱，還是把事分出去。',act:'這禮拜：把最近三個月多接的事寫下來，每件附一個數字。'},
'談過，但沒下文':{a:'談過沒下文，不是你講得不好，是沒有約好時間。這次要的不是再講一遍，是要一個日期。',adv:'寫一封短信，跟主管確認上次談的內容，請他給個回覆日期；過了日期還沒動，就換你準備下一步。',act:'今天：寄一封三行的確認信——上次談了什麼、你希望怎麼調、請他月底前回覆。'},
'談過，主管不同意':{a:'主管說不，代表這家公司短期給不了你要的。不用吵，也不用馬上走，先把退路備好。',adv:'先問清楚「不同意」是哪一塊：錢不行，還是分工也不行。有一項能動就先拿；都不行，開始準備轉職，拿到下一份再走。',act:'這個月：更新履歷，約兩個以前的同事或主管吃飯，問問外面的行情。'},
'公司根本沒人能談':{a:'沒人可以談，問題就不在你，在這個環境。你這種盤，在沒人帶的地方最吃虧，福伯會叫你開始看外面。',adv:'先寫下你要的三個條件：有人帶、分工清楚、多做有算。拿這三條去比外面的機會，不必急，但要開始。',act:'這禮拜：寫下下一份工作的三個條件，投兩封履歷試試水溫。'}};
XS.TALKS=Object.keys(XS.TALK);
XS.opener=function(x,talk,pain,v){x=(x||'').trim()||'每週報表';x=x.replace(/[。．.]+$/,'');var ask={'薪水':'能不能一起談一下待遇的調整？','職稱':'能不能把這塊正式寫進我的職責？','跟主管的相處':'我們能不能先講好，這塊你最在意的是什麼？'}[pain]||'我們能不能重新排一下工作的優先順序？';
 var T={'還沒談過':['「主管，最近'+x+'由我接手，原本的工作也還在。如果之後固定由我負責，'+ask+'」','「主管，想約你 20 分鐘。'+x+'這段時間都是我在做，我想確認之後的分工，'+ask+'」'],
 '談過，但沒下文':['「主管，上次聊到'+x+'的事，想跟你確認一下進度。我希望月底前能定下來，你看哪天方便？」','「主管，'+x+'的事想再跟你對一次。上次談完還沒有結論，可以約個時間把它定下來嗎？」'],
 '談過，主管不同意':['「主管，我理解'+x+'這部分現在沒辦法調。那我想確認，接下來半年，有哪一項是可以先動的？」','「主管，'+x+'的事我收到你的意思了。想請你給我一個方向：做到什麼程度，才有機會重新談？」'],
 '公司根本沒人能談':['「您好，我目前負責'+x+'，想了解這個職位的分工和考核方式。」','「我在上一份工作負責'+x+'，想請教貴公司：這類工作是由誰負責、怎麼算績效？」']};
 var a=T[talk]||T['還沒談過'];return a[(v||0)%a.length]};
XS.trialHTML=function(O){return '<div class="try11" id="try11"><div class="hd"><img class="fav10" src="assets/img/v3_avatar.jpg" alt=""><div><b>試試看，福伯怎麼幫你跟主管談</b><span>整本命書裡的工具，先給你用一次</span></div></div><label class="lb11" for="tryX">最近多接了什麼工作？</label><input id="tryX" placeholder="例：同事離職後，我接手了每週報表" maxlength="40"><button type="button" class="btn sec" id="tryGo">幫我整理開場白</button><div id="tryOut" hidden><div class="lb11">福伯幫你整理的開場白</div><blockquote class="sc10" id="tryT"></blockquote><div class="acts11"><button type="button" class="lnk10" id="tryC">複製</button><button type="button" class="lnk10" id="tryR">換個說法</button></div></div></div>'};
XS.bindTrial=function(O){var v=0,x=document.getElementById('tryX');if(!x)return;function go(){var o=document.getElementById('tryOut'),t=document.getElementById('tryT');t.classList.remove('in');t.innerHTML='<span class="typ10"><i></i><i></i><i></i></span>';o.hidden=false;setTimeout(function(){t.textContent=XS.opener(x.value.replace(/^[^，,]*後[，,]?/,'').replace(/^(最近)?(我)?(接手了|多接了|接了|接手)?/,''),O.talk,O.pain,v);t.classList.add('in')},500)}
 document.getElementById('tryGo').onclick=function(){v=0;go();this.textContent='重新整理'};document.getElementById('tryR').onclick=function(){v++;go()};document.getElementById('tryC').onclick=function(){XS.copyText(document.getElementById('tryT').textContent,'已複製開場白')}};
/* 購買區 v11 */
XS.buyHTML=function(o){o=o||{};var cp=XS.coupon(),h=o.href||'pay.html';
 return '<div class="buy10 b11'+(cp?' ok':'')+'"><div class="t11">你的完整八字命書</div>'+
 (cp?'<div class="p11"><s>NT$990</s><b>NT$690</b></div><div class="k ok11">✓ 300 元優惠已套用</div><a class="btn" href="'+h+'" data-buy data-buy-label="解鎖整本命書">解鎖整本命書・NT$690</a>':'<div class="p11"><b>NT$990</b></div><div class="k">加入官方 LINE 領結緣券</div><button type="button" class="btn" data-getcp data-href="pay.html">領取優惠，前往結帳</button><p class="keep11">已填寫的資料會保留，領券後回到原本的訂單。</p><a class="lnk10 c secbtn12" href="'+h+'" data-nocp>不加入 LINE，直接以 NT$990 購買</a>')+'</div>'};
var RP1=XS.renderPrice;XS.renderPrice=function(){RP1();if(!XS.coupon()){document.querySelectorAll('[data-buy]').forEach(function(b){b.innerHTML=(b.dataset.buyLabel||'解鎖整本命書')+'・NT$990'});document.querySelectorAll('[data-price]').forEach(function(e){e.innerHTML='NT$990'})}};
XS.cpnSheet=function(href){XS.sheet('<h3>領 300 元優惠</h3><div class="p11 sh11"><span>結緣價 <s>NT$990</s></span><b>NT$690</b></div><ol class="cps10"><li><b>加官方 LINE 好友</b><span>LINE 搜尋 ID，或用另一支手機掃 QR 碼</span></li><li><b>收到券碼</b><span>加好友後官方帳號會傳給你</span></li><li><b>貼回這裡</b><span>套用後直接回到你的訂單，資料都在</span></li></ol><div class="idrow10"><span>@xuanshuge</span><button class="btn lineg sm" data-copy="@xuanshuge">複製 ID</button></div><details class="mt8"><summary class="t-cap" style="text-align:center">改掃 QR 碼</summary><img src="assets/img/line_qr.png" alt="官方 LINE QR 碼" style="width:160px;display:block;margin:8px auto"></details><div class="line-slot" data-slot="line-oneclick"></div><div class="inrow mt16"><input id="cpc" placeholder="貼上券碼" aria-label="券碼"><button class="btn sec" id="cpa" style="width:auto;padding:0 18px">套用</button></div><p class="t-cap mt8" id="cperr" style="min-height:20px"></p>');
 var b=document.querySelector('#sht [data-copy]');if(b)b.onclick=function(){XS.copy(b)};
 var go=document.getElementById('cpa'),inp=document.getElementById('cpc');
 go.onclick=function(){if(!inp.value.trim()){document.getElementById('cperr').textContent='先貼上券碼';inp.focus();return}go.disabled=true;go.textContent='套用中…';setTimeout(function(){XS.coupon(true);XS.closeSheet();XS.renderBuy&&XS.renderBuy();XS.toast('300 元優惠已套用，帶你回到訂單');if(!/pay\.html/.test(location.pathname))setTimeout(function(){location.href=(href||'pay.html')},700)},600)}};
/* 陪讀工具 v11：直式卡片 */
var TH=XS.toolsHTML;
XS.toolsHTML=function(O){var h=TH(O),sv={};try{sv=JSON.parse(localStorage.getItem('xs11_rows')||'[]')}catch(e){sv=[]}if(!sv.length)sv=[{}];
 var cards='<div class="rows11" id="rows11">'+sv.map(function(r,i){return XS.rowCard(r,i)}).join('')+'</div><button type="button" class="add11" id="add11">＋新增一筆</button>';
 h=h.replace(/<table class="tf10">[\s\S]*?<\/table>/,cards).replace('每一列寫一件多接的事；填完會存在這支手機。','一次寫一件多接的事，寫完會存在這支手機。');
 h=h.replace('<button type="button" class="lnk10" id="scC">複製溝通稿</button>','<div class="acts11"><button type="button" class="lnk10" id="scC">複製溝通稿</button><button type="button" class="lnk10" id="scR">換個說法</button></div>');
 return h.replace('<b>主管溝通稿</b>','<b>主管溝通稿</b>').replace('三個拿去用的工具','福伯替你準備好的三樣工具')};
XS.rowCard=function(r,i){r=r||{};return '<div class="row11" data-i="'+i+'"><div class="n">第 '+(i+1)+' 件</div><label>多接的工作<input data-r="w" value="'+(r.w||'')+'" placeholder="'+(i===0?'例：新人帶訓':'')+'"></label><label>具體成果<input data-r="o" value="'+(r.o||'')+'" placeholder="'+(i===0?'例：三個新人提早一個月上手':'')+'"></label><label>想換到的條件<input data-r="c" value="'+(r.c||'')+'" placeholder="'+(i===0?'例：每月帶人津貼':'')+'"></label></div>'};
var BT=XS.bindTools;XS.bindTools=function(root){root=root||document;BT(root);var box=root.querySelector('#rows11');if(!box)return;
 function save(){var a=[].map.call(box.querySelectorAll('.row11'),function(c){var o={};c.querySelectorAll('[data-r]').forEach(function(i){o[i.dataset.r]=i.value});return o});localStorage.setItem('xs11_rows',JSON.stringify(a));var s=root.querySelector('[data-st="1"]');if(s){s.textContent='已存';s.classList.add('on')}}
 box.addEventListener('input',save);root.querySelector('#add11').onclick=function(){box.insertAdjacentHTML('beforeend',XS.rowCard({},box.children.length));save();box.lastElementChild.querySelector('input').focus()};
 var v=0,r=root.querySelector('#scR');if(r)r.onclick=function(){v++;var on=root.querySelector('[data-pain].on'),p=on?on.dataset.pain:'分工',e=root.querySelector('#scT');var alt=XS.opener('＿＿',v%2?'還沒談過':'談過，但沒下文',p,v);e.classList.remove('in');void e.offsetWidth;e.textContent=v%2?alt:XS.script(p).t;e.classList.add('in')}};
})();

/* ===== v12 ===== */
(function(){var XS=window.XS;
/* 四柱圖卡 */
XS.cardData=function(C,nm){var dm=XS.DM[C.dm],fv=XS.fav(C).map(function(i){return XS.EN[i]}).join('、');
 return {nm:nm,p:C.p.map(function(p){return p.g+p.z}),dm:dm.slice(0,2),img:(dm.split('，')[1]||'').split('：')[0],cnt:C.cnt,line:(XS.weak(C)?'幫你的'+fv+'偏少，需要有人帶、有人分工。':'自己的力量夠，換環境也適應得快。')}};
XS.chartCardHTML=function(C,nm){var d=XS.cardData(C,nm),mx=Math.max.apply(null,d.cnt);
 return '<div class="cc12" id="cc12"><div class="top"><span>'+nm+'的四柱</span><small>玄樞閣完整命書</small></div><div class="pp">'+d.p.map(function(x,i){return '<div'+(i===2?' class="dm"':'')+'><small>'+['年','月','日','時'][i]+'</small><b>'+x+'</b></div>'}).join('')+'</div><div class="dmn">日主 <b>'+d.dm+'</b>・'+d.img+'</div><div class="bars">'+d.cnt.map(function(n,i){return '<div><span>'+XS.EN[i]+'</span><i><em style="width:'+Math.max(6,n/Math.max(1,mx)*100)+'%;background:'+XS.COL[i]+'"></em></i><b>'+n+'</b></div>'}).join('')+'</div><p class="ln">'+d.line+'</p><div class="acts12"><button type="button" class="btn" id="ccSave">存成限動</button><button type="button" class="btn sec" id="ccLine">傳給朋友（LINE）</button></div></div>'};
XS.cardBlob=function(C,nm,cb){var d=XS.cardData(C,nm),W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d'),F='"Noto Sans TC","Noto Sans CJK TC",sans-serif';
 x.fillStyle='#F5F2EC';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.fillRect(72,260,W-144,1360);
 x.fillStyle='#A8803A';x.fillRect(72,260,W-144,10);
 x.fillStyle='#111';x.font='800 64px '+F;x.fillText(d.nm+'的四柱',140,420);
 x.font='500 36px '+F;x.fillStyle='#6B6B6B';x.fillText('玄樞閣完整命書・玄樞閣',140,480);
 d.p.forEach(function(p,i){var cx=200+i*226;x.fillStyle=i===2?'#F5F2EC':'#FAF9F6';x.fillRect(cx-90,560,180,250);x.fillStyle='#8A8A8A';x.font='500 34px '+F;x.textAlign='center';x.fillText(['年柱','月柱','日柱','時柱'][i],cx,620);x.fillStyle='#111';x.font='800 84px serif';x.fillText(p,cx,740);x.textAlign='left'});
 x.fillStyle='#111';x.font='700 52px '+F;x.fillText('日主 '+d.dm+'・'+d.img,140,930);
 var mx=Math.max.apply(null,d.cnt);d.cnt.forEach(function(n,i){var y=1010+i*92;x.font='600 44px '+F;x.fillStyle='#2E2E2E';x.fillText(XS.EN[i],140,y+36);x.fillStyle='#EEEAE2';x.fillRect(230,y,620,40);x.fillStyle=XS.COL[i];x.fillRect(230,y,Math.max(20,620*n/Math.max(1,mx)),40);x.fillStyle='#111';x.fillText(String(n),880,y+36)});
 x.font='500 44px '+F;x.fillStyle='#2E2E2E';x.fillText(d.line,140,1540);
 var lg=new Image();function fin(){x.fillStyle='#111';x.fillRect(0,H-220,W,220);if(lg.complete&&lg.naturalWidth){x.save();x.beginPath();x.arc(160,H-110,60,0,7);x.clip();x.drawImage(lg,100,H-170,120,120);x.restore()}
  x.fillStyle='#fff';x.font='800 46px '+F;x.fillText('玄樞閣・玄樞閣完整命書',250,H-120);x.font='500 32px '+F;x.fillStyle='#CFCFCF';x.fillText('免費看你的八字・LINE @xuanshuge',250,H-66);
  c.toBlob(function(bl){cb(bl)},'image/png')}lg.onload=fin;lg.onerror=fin;lg.src='assets/img/logo_official.png'};
XS.bindChartCard=function(C,nm){var a=document.getElementById('ccSave'),b=document.getElementById('ccLine');if(!a)return;
 function file(bl){try{return new File([bl],nm+'的四柱.png',{type:'image/png'})}catch(e){return null}}
 function dl(u){var l=document.createElement('a');l.href=u;l.download=nm+'的四柱.png';document.body.appendChild(l);l.click();l.remove()}
 a.onclick=function(){XS.cardBlob(C,nm,function(bl){var u=URL.createObjectURL(bl);XS.sheet('<h3>存成限動</h3><img class="shr" src="'+u+'" alt="四柱圖卡"><div class="acts mt16"><button class="btn" id="shrGo">分享到 IG</button><a class="btn sec" href="'+u+'" download="'+nm+'的四柱.png">下載圖片</a></div><button class="btn txt mt8" data-close style="width:100%">關閉</button>');var g=document.getElementById('shrGo'),f=file(bl);g.onclick=function(){if(f&&navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(function(){});else{dl(u);XS.toast('已存下圖卡，打開 IG 選這張')}}})};
 b.onclick=function(){XS.cardBlob(C,nm,function(bl){var f=file(bl),u=URL.createObjectURL(bl);if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],text:nm+'的四柱・玄樞閣完整命書'}).catch(function(){})}else{dl(u);XS.toast('已存下圖卡，打開 LINE 傳給朋友')}})}
};
/* 章節 */
XS.posLabel=function(i,N){return i<N-1?'第 '+(i+1)+' 篇／共 '+(N-1)+' 篇':'附錄／正文 '+(N-1)+' 篇'};
})();

/* ===== v13 ===== */
(function(){var XS=window.XS;
XS.SHOW_COUPON_PRICE_EARLY=false;
try{var qf=new URLSearchParams(location.search).get('early');if(qf!==null)sessionStorage.setItem('xs13_early',qf==='1'?'1':'0');var se=sessionStorage.getItem('xs13_early');if(se!==null)XS.SHOW_COUPON_PRICE_EARLY=se==='1'}catch(e){}
XS.KINDS=['同事離職，工作都丟給我','主管一直臨時加工作','做最多的人是我，功勞卻給別人','工作內容早就超過當初談好的範圍'];
XS.KIND={
'同事離職，工作都丟給我':{say:'同事走了，他的事落到你身上',ask:'這份工作當初是誰的、現在算誰的',script:'主管，同事離職後，他原本負責的＿＿也由我接手了。這份工作之後是要另外找人，還是固定由我負責？如果是我，我們能不能一起重新排分工？',act:'這禮拜：把接手過來的事列出來，每一件註明原本是誰的。',today:'把同事離職後接到手上的事列出來，註明原本是誰的。'},
'主管一直臨時加工作':{say:'主管臨時交辦的事一件接一件',ask:'哪些是臨時的、哪些該排進正式分工',script:'主管，最近臨時交辦的＿＿和＿＿，我都接下來了。想跟你確認一下優先順序：手上原本的＿＿，要先放哪一件？',act:'這禮拜：記下每次臨時加進來的事和花掉的時間。',today:'記下今天臨時加進來的事，和它花掉你多少時間。'},
'做最多的人是我，功勞卻給別人':{say:'事情是你做的，功勞卻記在別人名下',ask:'怎麼讓你做的事被看見',script:'主管，這個＿＿專案裡，＿＿和＿＿是我負責完成的。想跟你確認一下，之後這部分的成果和考核，會怎麼計算？',act:'這禮拜：把你完成的事寫成紀錄，附上日期和結果，寄一份給自己。',today:'把這週你完成的一件事寫下來，附上日期和結果。'},
'工作內容早就超過當初談好的範圍':{say:'現在做的事，早就超過當初談好的範圍',ask:'當初談好的範圍和現在實際做的差多少',script:'主管，我當初應徵時談好的是＿＿，現在另外負責＿＿和＿＿。想跟你重新對一次工作內容，看看職責和待遇能不能一起調整。',act:'這禮拜：找出當初的職務說明或錄取通知，和現在實際做的事並排比較。',today:'找出當初的職務說明，圈出現在多出來的工作。'}};
XS.kindOf=function(O){return XS.KIND[O.kind]||null};
/* 價格：flag 控制是否提前顯示折價 */
var B0=XS.buyHTML;
XS.buyHTML=function(o){o=o||{};var cp=XS.coupon(),h=o.href||'pay.html';
 if(!XS.SHOW_COUPON_PRICE_EARLY||cp)return B0(o);
 return '<div class="buy10 b11 e13"><div class="t11">完整個人八字命書</div><div class="op13">原價 <s>NT$990</s></div><div class="ep13">LINE 優惠價 <b>NT$690</b></div><div class="k">加入官方 LINE，現折 NT$300</div><button type="button" class="btn" data-getcp data-href="pay.html">領取 300 元優惠，前往結帳</button><p class="keep11">已填寫的資料會保留，領券後回到原本的訂單。</p><a class="lnk10 c secbtn12" href="'+h+'" data-nocp>直接以 NT$990 購買</a></div>'};
var RP2=XS.renderPrice;XS.renderPrice=function(){RP2();
 if(XS.coupon()){document.querySelectorAll('[data-buy]').forEach(function(b){b.innerHTML='解鎖完整命書・NT$690'})}
 else if(XS.SHOW_COUPON_PRICE_EARLY){document.querySelectorAll('[data-buy]').forEach(function(b){b.innerHTML='領取 300 元優惠，前往結帳'});document.querySelectorAll('[data-price]').forEach(function(e){e.innerHTML='<span class="strike">NT$990</span> NT$690'})}
 document.querySelectorAll('.bbar .pr b').forEach(function(e){if(!e.hasAttribute('data-price')){e.textContent=XS.coupon()||XS.SHOW_COUPON_PRICE_EARLY?'NT$690':'NT$990'}});
 document.querySelectorAll('.bbar .pr small').forEach(function(e){if(XS.SHOW_COUPON_PRICE_EARLY&&!XS.coupon())e.textContent='LINE 優惠價'})};
/* 線性圖示 */
var IC={table:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M9.5 9.5v10"/></svg>',
 chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5h16v10H9l-4.5 4v-4H4z"/><path d="M8 9h8M8 12h5"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="3.5" width="15" height="17" rx="2.5"/><path d="M8 9l1.5 1.5L12.5 7.5M8 15l1.5 1.5 3-3M14.5 9.5H17M14.5 15.5H17"/></svg>',
 calc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/></svg>',
 pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M13.5 7.5l3 3"/></svg>',
 proof:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h9l4 4v13H6z"/><path d="M9 12.5l2 2 4-4.5"/></svg>'};
XS.icon=function(k){return '<span class="ic13" aria-hidden="true">'+(IC[k]||'')+'</span>'};
})();

/* ===== v14 ===== */
(function(){var XS=window.XS;
XS.PROMISE='付款後先讀你問的那一章，24 小時內收到完整命書；未如期交付，全額退款。';
var IC0=XS.icon,S='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">',IC2={lock:S+'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>',work:S+'<rect x="3.5" y="7.5" width="17" height="12" rx="2.5"/><path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3.5 12.5h17"/></svg>',coin:S+'<circle cx="12" cy="12" r="8.5"/><path d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.5 0-2.5.8-2.5 1.9 0 2.6 5.2 1.4 5.2 4.1 0 1.1-1.1 2-2.7 2-1.2 0-2.2-.5-2.7-1.3M12 6.5V8M12 16v1.5"/></svg>',heart:S+'<path d="M12 19.5s-7.5-4.4-7.5-9.6A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 2.3c0 5.2-7.5 9.6-7.5 9.6z"/></svg>',send:S+'<path d="M4.5 12h13M12.5 6.5 18 12l-5.5 5.5"/></svg>'};
XS.icon=function(k){return IC2[k]?'<span class="ic13" aria-hidden="true">'+IC2[k]+'</span>':IC0(k)};
var B1=XS.buyHTML;XS.buyHTML=function(o){o=o||{};var h=B1(o);if(o.label&&!XS.coupon())h=h.replace('>領取優惠，前往結帳<','>'+o.label+'<');return h};
XS.renderBuy=function(){document.querySelectorAll('[data-buybox]').forEach(function(e){e.innerHTML=XS.buyHTML({href:e.dataset.href,label:e.dataset.label})});XS.renderPrice&&XS.renderPrice()};
XS.PAYLINE='綠界加密付款・一次付清・無自動續訂';
XS.REACT={
'同事離職，工作都丟給我':{r1:'難怪你會想走。原本只是幫個忙，做著做著，就變成你的工作了。',q:'主管有說過，你要幫忙到什麼時候嗎？',c:['沒說，就一直這樣','說會找人，但一直沒找','說是暫時的，已經好幾個月'],tag:'主管怎麼說',
 f:{'沒說，就一直這樣':'沒講期限，就是還沒有人決定。這件事，你可以先開口。','說會找人，但一直沒找':'「會找人」講久了，就變成不用找了。所以你要的不是安慰，是一個日期。','說是暫時的，已經好幾個月':'好幾個月就不叫暫時了。這個，你談的時候可以直接講。'}},
'主管一直臨時加工作':{r1:'這種最累。事情不是一次來，是一直來，你連排順序的空間都沒有。',q:'這些臨時的事，主管會跟你說哪件先做嗎？',c:['不會，全部都要','有時候會','都是我自己排'],tag:'優先順序',
 f:{'不會，全部都要':'全部都要，就等於沒排。你要的是他幫你排一次。','有時候會':'那就讓「有時候」變成「每次」。','都是我自己排':'你自己排，出事卻是你扛。這個要講。'}},
'做最多的人是我，功勞卻給別人':{r1:'這個最傷。做事的是你，被看見的卻是別人。',q:'你做的事，主管自己知道嗎？',c:['應該不知道','知道，但沒表示','知道，但功勞還是算別人'],tag:'主管知不知道',
 f:{'應該不知道':'不知道，就先讓他知道。不是邀功，是留紀錄。','知道，但沒表示':'知道卻沒表示，那就要把「表示」講成具體的東西。','知道，但功勞還是算別人':'那這次談，就談考核怎麼算。'}},
'工作內容早就超過當初談好的範圍':{r1:'這種最容易被當成理所當然。多做一次是幫忙，做久了就變成本分。',q:'待遇有跟著調過嗎？',c:['完全沒有','有一點，但不成比例','還沒談過'],tag:'待遇調過嗎',
 f:{'完全沒有':'範圍變了、待遇沒變，這就是可以談的地方。','有一點，但不成比例':'有調過，就代表可以談。差多少，我們算給他看。','還沒談過':'那就從對一次工作內容開始。'}}};
var YT={'印':['有沒有人拉你一把，帶你換到比較適合的位置？','身邊會出現願意帶你、幫你說話的人。'],'官殺':['責任或壓力是不是突然變大、被交辦更多事？','上面的要求會變多，責任跟著來。'],'財':['錢和事情是不是一起變多，忙，收入也在動？','事情和錢一起來，忙，但機會也多。'],'食傷':['是不是特別想表現、想做自己的東西，甚至想換跑道？','你會很想做出自己的東西，對現狀比較沒耐性。'],'比劫':['是不是有朋友同輩找你合作，錢也被分掉？','同輩的競爭和合作都變多，錢容易被分走。']};
var MX={'財':'事情和錢常一起來：最忙的那段時間，往往也是收入或花費變動最大的時候。','官殺':'責任常常從上面來：你比同年紀的人更早被交付要扛的事。','食傷':'你點子多、做得出東西，但悶著照別人方法做，很快就沒耐性。','印':'你身邊常有願意帶你的人，長輩、主管或老師，而且多半不是你去求來的。','比劫':'朋友同輩對你影響大，合作多，比較也多。'};
XS.obs=function(C){var EN=XS.EN,mx=XS.maxE(C),mr=XS.rel(C.dme,mx);
 var ys=XS.years(C,2022,2025),py=ys.filter(function(r){return r.rg==='印'||r.rg==='官殺'})[0]||ys[0],ty=XS.years(C,2026,2026)[0];
 return [{t:'你的盤裡'+EN[mx]+'最多（'+C.cnt[mx]+' 個），對你是'+XS.PLAIN[mr]+'。'+MX[mr],why:'四柱 '+C.p.map(function(p){return p.g+p.z}).join(' ')+'。日主'+C.p[2].g+EN[C.dme]+'，生在'+C.p[1].z+'月。'+XS.wxNote(C)},
  {t:py.y+' 年（'+py.gz+'）對你是'+XS.PLAIN[py.rg]+'的一年。你可以想想那年前後：'+YT[py.rg][0],y:py.y},
  {t:'今年 2026（'+ty.gz+'），'+ty.g+'對你是'+XS.PLAIN[ty.rg]+'：'+YT[ty.rg][1]+'這一年你會特別有感。'}]};
})();

/* ===== v15 ===== */
(function(){var XS=window.XS;
XS.WORKQ=['同事離職，工作都丟給我','主管一直臨時加工作','做最多的人是我，功勞卻給別人','工作內容早就超過當初談好的範圍','薪水跟不上做的事','跟主管處不來'];
var Q1='多出來的工作，主管有跟你說要幫忙多久嗎？',C1=['沒說，就一直做下去','有說，但一直延後','已經正式變成我的工作','其他情況'],S1={'沒說，就一直做下去':'沒有','有說，但一直延後':'有，但一直延後','已經正式變成我的工作':'已變成正式工作','其他情況':'其他'};
XS.REACT={
'同事離職，工作都丟給我':{r1:'同事走了，為什麼工作就變成你的？',q:Q1,c:C1,tag:'是否約定支援期限',short:S1},
'主管一直臨時加工作':{r1:'臨時的事一件接一件，你手上原本的事還在。',q:'這些臨時的事，主管會跟你說哪件先做嗎？',c:['不會，全部都要','有時候會','都是我自己排','其他情況'],tag:'主管是否排優先順序',short:{'不會，全部都要':'不會','有時候會':'有時候','都是我自己排':'自己排','其他情況':'其他'}},
'做最多的人是我，功勞卻給別人':{r1:'事情是你做的，被看見的卻是別人。',q:'你做的事，主管自己知道嗎？',c:['應該不知道','知道，但沒表示','知道，但功勞還是算別人','其他情況'],tag:'主管是否知道',short:{'應該不知道':'應該不知道','知道，但沒表示':'知道，沒表示','知道，但功勞還是算別人':'知道，功勞算別人','其他情況':'其他'}},
'工作內容早就超過當初談好的範圍':{r1:'現在做的，已經不是當初談好的那些。',q:'待遇有跟著調過嗎？',c:['完全沒有','有一點，但不成比例','還沒談過','其他情況'],tag:'待遇是否調整',short:{'完全沒有':'沒有','有一點，但不成比例':'有一點','還沒談過':'還沒談','其他情況':'其他'}}};
XS.TALKSHORT={'還沒談過':'還沒','談過，但沒下文':'談過，沒下文','談過，主管不同意':'談過，主管不同意','公司根本沒人能談':'沒人能談'};
})();

/* ===== v16：個人化回答・三層命盤解讀・開場白試用 ===== */
(function(){
XS.TALK['談過，主管說會處理']={a:'主管說會處理，那就要一個日期。',adv:'請主管給一個時間點，兩週內看分工有沒有真的動。',act:'今天：寄一封三行的信，把主管說會處理的事寫下來，請他給一個日期。'};
XS.TALKSHORT=XS.TALKSHORT||{};XS.TALKSHORT['談過，主管說會處理']='談過，說會處理';
XS.TALKS16=['還沒談過','談過，主管說會處理','談過，但沒下文','談過，主管不同意'];
XS.tg16=function(t){return !t||t==='還沒談過'?'none':t==='談過，主管說會處理'?'ok':t==='談過，但沒下文'?'nores':'no'};
XS.KR16={'同事離職，工作都丟給我':'同事離職後，工作都交給你了','主管一直臨時加工作':'主管一直臨時加工作給你','做最多的人是我，功勞卻給別人':'事情你做最多，功勞卻算到別人身上','工作內容早就超過當初談好的範圍':'你現在做的，早就超過當初談好的範圍'};
XS.UR16={'沒說，就一直做下去':'主管沒說要你幫多久','有說，但一直延後':'主管說過會處理，卻一直延後','已經正式變成我的工作':'這些事已經正式變成你的工作'};
XS.TR16={none:'你也還沒跟他談過',ok:'你跟主管談過，他說會處理',nores:'你談過一次，但沒有下文',no:'你談過，主管不同意'};
XS.recap16=function(O){var p=[];if(XS.KR16[O.kind])p.push(XS.KR16[O.kind]);else if(O.pain)p.push('你最在意的是'+O.pain);
 if(XS.UR16[O.until])p.push(XS.UR16[O.until]);else if(O.until&&O.until!=='其他情況'&&XS.REACT&&XS.REACT[O.kind])p.push(XS.REACT[O.kind].tag+'：'+(XS.REACT[O.kind].short[O.until]||O.until));
 p.push(XS.TR16[XS.tg16(O.talk)]);return p.join('，')+'。'};
XS.ans16=function(O,nm){var g=XS.tg16(O.talk);
 var H={none:'這份工作，福伯會建議你先別急著辭。',ok:'先別急著走，也先別急著放心。',nores:'先別急著走，但這次不能再等了。',no:'可以開始準備走了，但先別裸辭。'}[g];
 var T={none:'這才是福伯最在意的地方。還沒談過，就還不知道公司願不願意調。如果今天換了公司，卻還是習慣把別人的事接下來，半年後，你可能又會遇到一樣的問題。',
  ok:'主管說會處理，但「會處理」不是日期。給他兩週：分工有動，就留下來看；沒動，就是沒在處理。',
  nores:'談過沒下文，不是你講得不好，是那次沒約好時間。這次不用再講一遍，要一個回覆日期；過了日期還不動，就換你準備下一步。',
  no:'主管說不，代表這家公司短期給不了你要的。先問清楚不行的是錢還是分工，有一項能動就先拿；都不行，拿到下一份再走。'}[g];
 return '<b class="h16">'+nm+'，'+H+'</b><span class="rc16">你剛剛說，'+XS.recap16(O)+'</span><span class="t16">'+T+'</span>'};
XS.do16=function(O,KD){var g=XS.tg16(O.talk);if(g==='none')return KD&&KD.act?KD.act:XS.TALK['還沒談過'].act;return (XS.TALK[O.talk]||XS.TALK['還沒談過']).act};
XS.RM16={'財':['財','代表錢，也代表你手上要扛的現實責任','財多、自己的力氣偏少，事情和責任會一直來，一個人分不完'],'官殺':['官殺','代表規矩和壓力，也連到主管和考核','壓力一多，你會先怪自己做得不夠'],'印':['印','代表學習和靠山','有人帶你，你才發揮得出來'],'食傷':['食傷','代表表現和說話','悶著做、不說出來，最容易累'],'比劫':['比劫','代表同輩和競爭','跟同事怎麼分工，常是你的課題']};
XS.KA16={'同事離職，工作都丟給我':'接下同事的工作','主管一直臨時加工作':'一直接主管臨時加的事','做最多的人是我，功勞卻給別人':'做最多的事','工作內容早就超過當初談好的範圍':'做的早就超過當初談好的'};
XS.read16=function(O,C){var EN=XS.EN,mx=XS.maxE(C),wk=XS.weak(C),r=XS.rel(C.dme,mx),m=XS.RM16[r]||XS.RM16['財'];
 var chart='日主'+XS.DM[C.dm].slice(0,2)+'・'+EN[mx]+'最多，共 '+C.cnt[mx]+' 個・'+(wk?'身弱':'身強')+'。';
 var rd='在這套命理解讀裡，'+EN[mx]+'對你來說是「'+m[0]+'」：'+m[1]+'。'+(wk?m[2]+'。':'');
 var g=XS.tg16(O.talk),fit;
 if(g==='none'){var ms=[];if(O.until!=='有說，但一直延後'&&O.until!=='已經正式變成我的工作')ms.push('期限');ms.push('分工');ms.push('回報');
  var js=ms.length>1?ms.slice(0,-1).join('、')+'與'+ms[ms.length-1]:ms[0];
  fit='你'+(XS.KA16[O.kind]||'多接了工作')+'，卻還沒談'+js+'。福伯會先請你確認這'+['','一','兩','三'][ms.length]+'件事。'}
 else fit={ok:'你跟主管談過，他說會處理。福伯會請你要一個日期，兩週內看分工有沒有真的動。',nores:'你談過一次但沒下文，缺的是一個期限。福伯會請你用一封確認信，要一個回覆日期。',no:'主管已經不同意。福伯會請你先問清楚不行的是哪一塊，同時把履歷整理好。'}[g];
 return {chart:chart,read:rd,fit:fit,short:EN[mx]+'最多（'+C.cnt[mx]+' 個），對'+XS.DM[C.dm].slice(0,2)+'來說是「'+m[0]+'」，'+m[1]+'。'+(wk?'你又身弱，事情一多就容易全攬在自己身上。':'')}};
XS.try16HTML=function(O){var q=O.kind==='同事離職，工作都丟給我'?'同事離職後，你多接了哪件事？':'最近多接了哪件事？';
 return '<div class="try16"><label class="lb16" for="t16x">'+q+'</label><div class="in16"><input id="t16x" maxlength="30" placeholder="例如：每週整理業績報表" autocomplete="off"></div><button type="button" class="btn dk16" id="t16g">幫我想怎麼跟主管說</button><div id="t16o" hidden><div class="msg16"><img class="fav10" src="assets/img/v3_avatar.jpg" alt=""><div class="bb"><small>明天可以這樣開口</small><p id="t16t"></p><div class="ac16"><button type="button" class="lnk10" id="t16c">複製這段</button><button type="button" class="lnk10" id="t16r">換個說法</button></div></div></div><ul class="lk16">'+['主管說「大家都很忙」，下一句怎麼回','怎麼提出重新分工，才不像在抱怨','三個月後，該留下還是離開'].map(function(x){return '<li>'+XS.icon('lock')+'<span>'+x+'</span></li>'}).join('')+'</ul></div></div>'};
XS.line16=function(O,x,v){x=(x||'').trim().replace(/[。.！!]$/,'')||'這些多出來的工作';var g=XS.tg16(O.talk),u=O.until;
 var lead=O.kind==='同事離職，工作都丟給我'?'○○離職後，'+x+'一直是我在做':x+'這件事，最近一直是我在做';
 var A={none:['主管，想跟你約 15 分鐘。'+lead+'。我想先確認：這是暫時支援，還是之後都算我的？'+(u==='沒說，就一直做下去'?'如果是暫時的，能不能給我一個期限？':'')+'如果要繼續做，原本手上哪一件可以先放掉？','主管，'+lead+'，我想把它做好。可以一起排一下優先順序嗎？我怕兩邊都顧不好。'],
  ok:['主管，上次你說'+x+'會再安排，想跟你確認時間：我們訂在月底前調整好，可以嗎？','主管，上次談到'+x+'的分工，我先把目前進度整理好了。想請你給我一個日期，我好安排手上的事。'],
  nores:['主管，上次跟你提過'+x+'的事，想確認一下：這週五前可以給我一個答覆嗎？','主管，'+x+'我已經做了一段時間，上次談的分工還沒定案。我們約個時間，把它定下來好嗎？'],
  no:['主管，我理解'+x+'現在沒辦法調人。那能不能先把它寫進我的考核，讓多做的事被算到？','主管，'+x+'如果之後都由我負責，想跟你談一下待遇或職稱要怎麼對應。']}[g];
 return '「'+A[v%A.length]+'」'};
XS.bind16=function(O){var v=0,x=document.getElementById('t16x'),g=document.getElementById('t16g');if(!x||!g)return;
 function go(){var o=document.getElementById('t16o'),t=document.getElementById('t16t');o.hidden=false;t.innerHTML='<span class="typ10"><i></i><i></i><i></i></span>';setTimeout(function(){t.textContent=XS.line16(O,x.value,v)},450);try{XS.track('trial16')}catch(e){}}
 g.onclick=function(){if(!x.value.trim())x.value='每週整理業績報表';v=0;go()};
 x.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();g.click()}});
 document.getElementById('t16r').onclick=function(){v++;go()};
 document.getElementById('t16c').onclick=function(){XS.copyText(document.getElementById('t16t').textContent,'已複製')}};
})();

/* ===== v17：福伯再確認一件事・主管三種回應・三個月計畫 ===== */
(function(){
if(XS.DEMO&&!XS.DEMO.refuse)XS.DEMO.refuse='很常這樣';
XS.REFQ='別人請你幫忙，你是不是當下很難拒絕，回到家才覺得不舒服？';
XS.REFS=['很常這樣','偶爾','其實不會'];
XS.REFR={'很常這樣':'那就對了。你這個人啊，事情來了就先接，接完才想到自己忙不忙。','偶爾':'偶爾還好，代表你會拒絕，這次只是沒拒絕。那問題比較在主管沒排好，不全在你。','其實不會':'那福伯看錯一半了。你會拒絕，卻還是被塞滿，那問題在這個位置，不在你的個性。'};
XS.REFA={'很常這樣':'這次先別急著換公司。你換到哪裡，只要還是先接再說，別人的事還是會跑到你桌上。先練一句「我看一下手上的事，晚點回你」。','偶爾':'你不是不會拒絕，是這次沒人問過你就塞過來了。所以要談的是分工，不是你的個性。','其實不會':'你會拒絕，事情還是落到你身上，那就是這個位置的安排有問題。先談一次，談不動，就換位置也不算逃。'};
XS.REFDO={'很常這樣':'今天先做這件事就好：下一個人請你幫忙，先說「我看一下手上的事，晚點回你」，不要當場答應。','偶爾':null,'其實不會':'今天先做這件事就好：把手上的事分成兩欄，一欄主管指派的、一欄同事離職留下的。'};
XS.chartFirst=function(O,C){var EN=XS.EN,mx=XS.maxE(C),wk=XS.weak(C),r=XS.rel(C.dme,mx),m=(XS.RM16||{})[r]||['財','代表錢，也代表你手上要扛的現實責任'];
 return '你是'+XS.DM[C.dm].slice(0,2)+'，盤上'+EN[mx]+'最多，有 '+C.cnt[mx]+' 個。'+EN[mx]+'對你是「'+m[0]+'」，'+m[1]+'。'+(wk?'你又身弱，這種盤的人，別人一開口就先接，推得少。':'你自己扛得住，所以別人習慣把事交給你。')};
XS.BOSS17=[
 {k:'主管說「大家最近都很忙」',a:'「我知道大家都忙，所以想先確認：這些事要撐到什麼時候？如果還要一段時間，原本手上哪一項可以先放掉？」',n:'他說「先撐一下」：「好，那我們訂個日期，月底再一起看一次，可以嗎？」'},
 {k:'主管說「這本來就是你的工作」',a:'「了解。那我想確認範圍：這些事之後都算我的話，考核和待遇是不是也一起調整？我想把它寫清楚。」',n:'他說「現在沒辦法加薪」：「那先把它寫進我的負責範圍和考核，年底照這個談，可以嗎？」'},
 {k:'主管說「再看看」',a:'「好，那我們訂下週五前給我一個答覆，可以嗎？我好安排手上的事。」',n:'第二次還是「再看看」：不用再追。打開三個月去留判斷表，開始準備下一步。'}];
XS.PLAN3=[['第 1 個月','談分工、要一個期限','帶著工作整理表去談，談完寄一封三行確認信。'],['第 2 個月','看有沒有真的動','每週記一次：多接的事少了沒、主管有沒有照說的做。'],['第 3 個月','決定留下或開始找','用三個月去留判斷表勾一勾，兩項以上沒動，就開始投履歷。']];
XS.line17=function(O){var it='',ln='';try{it=localStorage.getItem('xs17_item')||'';ln=localStorage.getItem('xs17_line')||''}catch(e){}return {item:it,line:ln||(XS.line16?XS.line16(O,it,0):'')}};
})();

/* ===== v18 ===== */
(function(){
if(XS.DEMO){XS.DEMO.dur=XS.DEMO.dur||'快三個月了';XS.DEMO.like=XS.DEMO.like||'滿像的';XS.DEMO.hand=XS.DEMO.hand||'先答應，回去才後悔'}
XS.DURS=['不到一個月','快三個月了','半年以上'];
XS.DURP={'不到一個月':'才不到一個月','快三個月了':'快三個月了','半年以上':'都半年多了'};
XS.durLine=function(O){var p=XS.DURP[O.dur]||O.dur;return {'沒說，就一直做下去':p+'，也沒人說要你接到什麼時候。','有說，但一直延後':p+'，說好的處理還在拖。','已經正式變成我的工作':p+'，就這樣變成你的了。'}[O.until]||p+'。'};
XS.LIKES=['滿像的','只有工作會這樣','其實不太像'];
XS.LIKER={'滿像的':'嗯。所以這不只是這份工作的問題，換了地方也要留意。','只有工作會這樣':'那就好辦一點：問題比較在這個位置，不在你這個人。','其實不太像':'好，那福伯收回這句。你會拒絕，事情還是落到你身上，那就是分工本身的問題。'};
XS.HANDQ='別人臨時把事情交給你，你通常會怎麼做？';
XS.HANDS=['先答應，回去才後悔','會先確認自己有沒有時間','看是誰開口','以上都不像我'];
XS.HANDR={'先答應，回去才後悔':'這跟盤上看到的一樣：事情來了先接，自己的事往後擺。所以除了談分工，你也要練一句緩衝的話。','會先確認自己有沒有時間':'那你其實會顧自己的時間。這次會變成這樣，問題比較在主管沒排好，不在你。','看是誰開口':'所以你不是不會拒絕，是對某些人拒絕不了。主管開口的事，最需要先講清楚期限。','以上都不像我':'好，那福伯先不拿個性說事。單看你說的情況，該談的就是分工跟期限。'};
XS.HANDDO={'會先確認自己有沒有時間':'把手上的事排出先後，挑最後兩件，拿去問主管哪件可以晚點做。','以上都不像我':'找主管約 15 分鐘，只問一件事：這些多出來的事，要接到什麼時候。','先答應，回去才後悔':'別人臨時請你幫忙，先回一句「我看一下手上的事，晚點回你」，不要當場答應。','看是誰開口':'把多接的事標上是誰交代的。主管交代的那幾件，先拿去問期限。'};
XS.ans18=function(O,nm){var g=XS.tg16?XS.tg16(O.talk):'none',u=O.until,L,P,B;
 if(g==='none'){L='福伯會建議你，先跟主管談一次，再決定要不要走。';
  if(u==='已經正式變成我的工作'){P='這些事已經算你的了。你還不知道的是：待遇跟職責，有沒有要一起調。';B='有調，就值得留；不調，就該開始準備。'}
  else if(u==='有說，但一直延後'){P='主管說過會處理，卻一直延後。你還不知道他是真的在處理，還是在拖。';B='這兩種情況，福伯給你的建議會完全不同。'}
  else{P='你現在還不知道，這些多出來的工作，到底是暫時幫忙，還是以後都算你的。';B='這兩種情況，福伯給你的建議會完全不同。'}}
 else if(g==='ok'){L='福伯會建議你，先給主管兩週，再決定要不要走。';P='他說會處理，但你還不知道是真的會調，還是說說而已。';B='兩週內分工有沒有動，決定你接下來怎麼做。'}
 else if(g==='nores'){L='福伯會建議你，再談一次，這次要一個日期。';P='上次沒下文，你還不知道是主管忘了，還是根本不想調。';B='拿得到日期跟拿不到，接下來的路完全不同。'}
 else{L='福伯會建議你，開始準備，但先別裸辭。';P='主管不同意，你還不知道是錢不行，還是分工也不行。';B='只要有一項能動，就先拿；都不行，再走。'}
 return '<p class="l18">'+L+'</p><p>'+P+'</p><p class="b18">'+B+'</p>'};
XS.plain18=function(O,C){var mx=XS.maxE(C),wk=XS.weak(C),r=XS.rel(C.dme,mx);
 var a={'財':'事情和責任會自己找上門','官殺':'壓力和規矩常壓在你身上','印':'你需要有人帶，才發揮得出來','食傷':'你想法多，悶著做最容易累','比劫':'同事之間怎麼分工，常是你的課題'}[r]||'事情和責任會自己找上門';
 return '從你的盤來看，'+a+'；'+(wk?'而你通常先接下來，自己的事往後擺。':'你也扛得住，所以別人習慣把事交給你。')};
XS.TONES=['委婉一點','直接一點','像我平常講話'];
XS.opener18=function(O,x,t){x=(x||'').trim().replace(/[。.！!]$/,'')||'這些多出來的工作';var lv=O.kind==='同事離職，工作都丟給我';
 return ['「主管，想跟你約 15 分鐘，不急。'+(lv?'○○離職後，':'')+x+'一直是我在幫忙。我想先跟你確認一下：這是暫時支援，還是之後都會由我負責？如果要繼續做，我們可以一起看看，原本手上哪一件先放一放嗎？」',
 '「主管，'+x+'我已經做了一段時間。我想確認：這是暫時的，還是以後都算我的？如果是我的，原本哪一件要交出去？」',
 '「主管，跟你喬個時間～'+x+'最近都是我在弄，想問一下這是先幫忙一陣子，還是之後就固定給我？固定給我的話，其他的事可能要幫我調一下。」'][t||0]};
XS.BOSS18=[
 {k:'主管說「大家最近都很忙」',a:['「我知道大家都忙，所以想先跟你確認一下：這些事大概要撐到什麼時候？如果還要一段時間，原本手上哪一項可以先放一放？」','「我知道大家都忙。所以我需要一個日期：這些事要接到什麼時候？原本哪一項先放掉？」','「我懂啦，大家都很忙～那這些大概要幫到什麼時候？還是我手上哪個可以先放一下？」'],n:'他說「先撐一下」：「好，那我們訂個日期，月底再一起看一次，可以嗎？」'},
 {k:'主管說「這本來就是你的工作」',a:['「了解。那我想跟你確認一下範圍：如果這些事之後都算我的，考核和待遇是不是也可以一起調整？想把它寫清楚。」','「好。那這些算我的職責的話，考核和待遇也要一起調。我想把範圍寫清楚。」','「OK，那如果之後都算我的，考核跟薪水那邊可以一起看一下嗎？我想把範圍講清楚一點。」'],n:'他說「現在沒辦法加薪」：「那先寫進我的負責範圍和考核，年底照這個談，可以嗎？」'},
 {k:'主管說「再看看」',a:['「好，那我們訂下週五前給我一個答覆，可以嗎？我好安排手上的事。」','「可以給我一個日期嗎？下週五前，我需要知道答案。」','「好喔，那下週五前跟我說一下？我手上的事才好排。」'],n:'第二次還是「再看看」：不用再追。打開三個月去留判斷表，開始準備下一步。'}];
})();


/* ===== v19 ===== */
(function(){
var XS=window.XS,EN=XS.EN;
/* scoring-only flag: ?ailabel=1 changes the 福伯 name label only */
try{var q=new URLSearchParams(location.search);if(q.get('ailabel')==='1')sessionStorage.setItem('xs19_ai','1');if(q.get('ailabel')==='0')sessionStorage.removeItem('xs19_ai')}catch(e){}
XS.AILABEL=(function(){try{return sessionStorage.getItem('xs19_ai')==='1'}catch(e){return false}})();
XS.NAMELABEL=XS.AILABEL?'福伯｜AI 八字命書陪讀':'福伯｜命書陪讀';
XS.applyNm=function(){document.querySelectorAll('[data-nm]').forEach(function(e){e.textContent=XS.NAMELABEL})};
document.addEventListener('DOMContentLoaded',XS.applyNm);
if(XS.DEMO){XS.DEMO.dur=XS.DEMO.dur||'快三個月了';delete XS.DEMO.hand}
/* chat: natural follow-ups */
var R=XS.REACT&&XS.REACT['同事離職，工作都丟給我'];
XS.UMAP19={'主管交代的，但沒說到什麼時候':'沒說，就一直做下去','沒人接，我就先頂著':'沒說，就一直做下去','主管說會補人，一直沒補':'有說，但一直延後','已經正式算我的了':'已經正式變成我的工作'};
if(R){R.r1='';R.q='這些工作是主管交代你接，還是沒人接，你就先頂著？';R.c=Object.keys(XS.UMAP19)}
XS.TALKQ19={'主管交代的，但沒說到什麼時候':'那這件事，你跟主管談過了嗎？','沒人接，我就先頂著':'所以是你自己先扛下來的。主管知道嗎？你們談過了嗎？','主管說會補人，一直沒補':'說會補又沒補……那你有再去問過嗎？','已經正式算我的了':'變成你的之後，待遇有跟主管談過嗎？'};
XS.DURQ19={none:'那你這樣幫忙多久了？',ok:'主管說會處理，那是多久前的事？',nores:'上次談，是多久以前？',no:'主管說不之後，你又撐了多久？'};
XS.DURR19=function(O){var g=XS.tg16(O.talk);if(g==='none')return {'不到一個月':'才不到一個月，還早。先別急著下決定。','快三個月了':'三個月啊……難怪你開始想換工作了。','半年以上':'半年多了，這已經不是幫忙了。'}[O.dur]||'';
 return {'不到一個月':'那還在等的範圍內。','快三個月了':'快三個月都沒動，那就不只是忙了。','半年以上':'半年多……我懂你為什麼想走了。'}[O.dur]||''};
XS.DURX={'不到一個月':'快一個月','快三個月了':'快三個月','半年以上':'半年多'};
XS.DURY={'不到一個月':'幾個禮拜','快三個月了':'快三個月','半年以上':'半年多'};
/* three layers */
XS.facts19=function(C){var d=C.dme,mx=XS.maxE(C),s=C.cnt[d]+C.cnt[(d+4)%5],tot=C.cnt.reduce(function(a,b){return a+b},0);
 return [XS.DM[C.dm].slice(0,2)+'日主',EN[mx]+'有 '+C.cnt[mx]+' 個，是盤上最多的',EN[d]+'和'+EN[(d+4)%5]+'（幫你的字）加起來只有 '+s+' 個'+(s*2<tot?'，偏弱':'，夠力'),'生在'+C.p[1].g+C.p[1].z+'月']};
XS.RD19={
 '財':{w:['這類組合，福伯會特別留意一件事：你很容易把別人的責任，也一起扛到自己身上。','還有一點你沒說，但盤上看得到：這種盤的人做得多，卻常常開不了口談錢、談職稱。'],s:['財多又扛得住，事情和機會都會找上你，你也接得下來。','你沒說的是：接得下來，不代表都該接。你比自己以為的更有籌碼。']},
 '官殺':{w:['官殺重的盤，壓力常從上面來，你習慣先達成別人的要求。','你沒提到的是：這種盤的人對自己比對別人嚴，累了也不太說。'],s:['官殺有力，你扛得住規矩和壓力，主管也習慣倚重你。','你沒說的是：被倚重久了，很容易被當成「本來就該做」。']},
 '印':{w:['印多的人想得深，做決定前會反覆想很久。','你沒提到的是：你其實需要有人帶，一個人單打獨鬥最耗。'],s:['印旺的人有底氣，也有人願意幫。','你沒說的是：你想太久，常錯過開口的時機。']},
 '食傷':{w:['食傷重的人有想法、想表現，被綁在雜事裡最悶。','你沒提到的是：你累，不全是因為事情多，是做的事不是你想做的。'],s:['食傷有力，你點子多、做事有自己的方法。','你沒說的是：被分配的事一多，你會先失去的是熱情，不是體力。']},
 '比劫':{w:['比劫多的人重義氣，同事有難，你會先幫。','你沒提到的是：同輩之間的比較，常比工作量更讓你累。'],s:['比劫旺，你獨立、好勝，不愛求人。','你沒說的是：不愛求人，所以事情常卡在你一個人身上。']}};
XS.read19=function(C){var r=XS.rel(C.dme,XS.maxE(C));return (XS.RD19[r]||XS.RD19['財'])[XS.weak(C)?'w':'s']};
XS.cmp19=function(O){var k=O.kind,a;
 if(k==='同事離職，工作都丟給我')a='同事走了'+(XS.DURX[O.dur]?XS.DURX[O.dur]:'一陣子')+'，你一直在接他的工作';else a=(XS.KR16[k]||'你最在意的是'+(O.pain||'分工'))+(XS.DURX[O.dur]?'，已經'+XS.DURX[O.dur]:'');
 var t={none:'，卻還沒跟主管談過期限。',ok:'；主管說會處理，到現在還沒動。',nores:'；談過一次，沒有下文。',no:'；主管已經說不。'}[XS.tg16(O.talk)];
 if(O.until==='已經正式變成我的工作'&&XS.tg16(O.talk)==='none')t='，事情已經算你的，待遇卻還沒談。';
 return a+t+'盤上那兩點，跟你現在卡住的地方是同一件事。'};
XS.FLAGS19=function(){try{return JSON.parse(localStorage.getItem('xs19_flag')||'{}')}catch(e){return {}}};
XS.layers19=function(O,C){var F=XS.FLAGS19();
 return '<div class="ly19"><div class="y19 c"><span class="lb19">你的命盤</span><ul>'+XS.facts19(C).map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><small>四柱 '+C.p.map(function(p){return p.g+p.z}).join(' ')+'</small></div>'+
 '<div class="y19 r"><span class="lb19">福伯的解讀</span>'+XS.read19(C).map(function(t,i){var off=!!F[i];return '<div class="rd19'+(off?' off':'')+'"><p>'+t+'</p><button type="button" data-flag19="'+i+'" aria-pressed="'+off+'">'+(off?'已標記不太像・福伯先不算這點':'這點不太像')+'</button></div>'}).join('')+'</div>'+
 '<div class="y19 u"><span class="lb19">對照你剛才說的</span><p>'+XS.cmp19(O)+'</p></div></div>'};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-flag19]');if(!b)return;var F=XS.FLAGS19(),i=b.dataset.flag19;if(F[i])delete F[i];else F[i]=1;try{localStorage.setItem('xs19_flag',JSON.stringify(F))}catch(x){}
 document.querySelectorAll('[data-flag19="'+i+'"]').forEach(function(x){var off=!!F[i];x.closest('.rd19').classList.toggle('off',off);x.setAttribute('aria-pressed',off);x.textContent=off?'已標記不太像・福伯先不算這點':'這點不太像'});if(XS.track)XS.track('reading_flag',{i:i,v:!!F[i]})});
/* trial: personal first paragraph */
XS.ans19=function(O,nm){var g=XS.tg16(O.talk),u=O.until,lv=O.kind==='同事離職，工作都丟給我',dx=XS.DURX[O.dur];
 var ctx=lv?'同事離職'+(dx?dx+'了':'後')+'，工作一直是你在接':(XS.KR16[O.kind]||'你多扛了不少事')+(dx?'，已經'+dx:'');
 var L,P1,P2,B;
 if(g==='none'){L='福伯會勸你先別急著走。';
  if(u==='已經正式變成我的工作'){P1=ctx+'，現在已經正式算你的了，待遇卻沒人提。';P2='你現在最需要弄清楚的，是職責變多了，職稱或待遇有沒有要一起調。';B='有調，就值得留；不調，再準備走也不遲。'}
  else if(u==='有說，但一直延後'){P1=ctx+'，主管說過會補人，卻一直沒補。';P2='你現在最需要弄清楚的，是他真的在找人，還是在拖。';B='這兩種情況，福伯給你的建議會差很多。'}
  else{P1=ctx+'，主管卻沒說要你幫到哪一天。';P2='你現在最需要弄清楚的，是這些工作究竟算暫時支援，還是公司已經打算讓你長期負責。';B='這兩種情況，福伯給你的建議會差很多。'}}
 else if(g==='ok'){L='福伯會勸你，再等兩週，但要有日期。';P1=ctx+'。你跟主管談過，他說會處理。';P2='你現在最需要弄清楚的，是「會處理」到底是哪一天。';B='兩週內有沒有動，決定你接下來怎麼走。'}
 else if(g==='nores'){L='福伯會勸你，再談一次，這次要一個日期。';P1=ctx+'。你談過一次，到現在都沒下文。';P2='你現在最需要弄清楚的，是主管忘了，還是根本不想調。';B='拿得到日期跟拿不到，接下來的路完全不同。'}
 else{L='福伯會勸你開始準備，但先別裸辭。';P1=ctx+'。你談過，主管不同意。';P2='你現在最需要弄清楚的，是錢不能動，還是分工也不能動。';B='只要有一項能動，就先拿；都不行，再走。'}
 return '<p class="l18">'+(nm?nm+'，':'')+L+'</p><p>'+P1+'</p><p>'+P2+'</p><p class="b18">'+B+'</p>'};
/* opener pre-filled with known facts */
XS.lead19=function(O,x){x=(x||'').trim().replace(/[。.！!]$/,'');var lv=O.kind==='同事離職，工作都丟給我',dy=XS.DURY[O.dur]||'段時間';
 if(lv)return x?'○○離職後，'+x+'這'+dy+'一直是我在接手':'○○離職後，這'+dy+'他的工作一直是我在接手';
 return x?x+'這'+dy+'一直是我在做':'這些多出來的工作，這'+dy+'一直是我在做'};
XS.opener18=function(O,x,t){var L=XS.lead19(O,x);
 return ['「主管，想跟你約 15 分鐘，不急。'+L+'。我想先跟你確認一下：這是暫時支援，還是之後都會由我負責？如果要繼續做，我們可以一起看看，原本手上哪一件先放一放嗎？」',
 '「主管，'+L+'。我想確認：這是暫時的，還是以後都算我的？如果是我的，原本哪一件要交出去？」',
 '「主管，跟你喬個時間～'+L+'，想問一下這是先幫忙一陣子，還是之後就固定給我？固定給我的話，其他的事可能要幫我調一下。」'][t||0]};
/* reader: locked scenario first; several boss reactions */
var B=XS.BOSS18;
XS.BOSS19=[B[1],B[2],{k:'主管說「那你覺得誰比較適合？」',a:['「我先整理一張表給你：這幾件事原本是誰的、現在花我多少時間，我們再一起決定交給誰，好嗎？」','「我整理一張表：每件事原本是誰的、花我多少時間。接著請你決定交給誰。」','「我先列個表給你看～哪些原本是誰的、花我多少時間，再一起看丟給誰比較順？」'],n:'他還是推回給你：「那至少排個順序：這個月哪兩件先不做？」'},B[0]];
XS.STAY19=['主管給了明確的期限或答覆','多接的事，有一部分交出去了','職稱、待遇或考核有跟著調','你在這裡還想學、還有路可以走'];
XS.stayR19=function(n){return n===0?['勾完再看結果','三個月後回來勾一次，福伯幫你看是留還是走。']:n>=3?['值得留下','條件有在動。把談好的內容寫進考核，年底照這個談。']:n===2?['再談一次','一半有動。帶著整理表再約一次，這次要一個日期。']:['開始準備離開','三個月都沒動，答案已經出來了。先更新履歷，拿到下一份再走。']};
})();

/* ===== v20（第十九版）2026-12-19：方案一定價、LINE 綠色領券鈕、加購 ===== */
(function(){
var XS=window.XS;if(!XS)return;
XS.AILABEL=false;XS.NAMELABEL='福伯｜命書陪讀';
XS.SHOW_COUPON_PRICE_EARLY=false;
try{sessionStorage.removeItem('xs13_early')}catch(e){}
var LIST=1490,BASE=990,OFF=300,A2=499,AQ=299;
XS.LIST=LIST;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k)==='1';localStorage.setItem(k,v?'1':'')}catch(e){return false}}
XS.addon=function(k,v){return ls('xs20_add_'+k,v)};
XS.addonSum=function(){return (XS.addon('b2')?A2:0)+(XS.addon('q')?AQ:0)};
XS.basePay=function(){return XS.coupon()?BASE-OFF:BASE};
XS.total20=function(){return XS.basePay()+XS.addonSum()};
var fmt=function(n){return 'NT$'+n.toLocaleString('en-US')};
XS.fmt20=fmt;
var LINEICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M12 3.2C6.6 3.2 2.2 6.7 2.2 11c0 3.9 3.5 7.1 8.2 7.7.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.6 1.1-.5 5.8-3.4 7.9-5.8 1.5-1.6 2.1-3.2 2.1-4.9 0-4.3-4.4-7.8-10.1-7.8z"/><text x="12" y="13.1" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="5.2" fill="#06C755">LINE</text></svg>';
XS.LINEICON20=LINEICON;
function lineBtn(extra){return '<button type="button" class="linebtn20" data-line20 '+(extra||'')+'>'+LINEICON+'<span class="tx"><span>加入官方 LINE 領首購折價券</span><small>官方 LINE ID @xuanshuge</small></span></button>'}
XS.lineBtn20=lineBtn;
function days(){return Math.max(0,Math.ceil((new Date('2027-01-31T23:59:59+08:00')-Date.now())/864e5))}
function promo(){return '<div class="promo20"><span>⏳ 首波結緣倒數至 2027/1/31・剩 '+days()+' 天</span><span class="lm">首波限量名額</span></div>'}
function addons(){var b=XS.addon('b2'),q=XS.addon('q');return '<div class="add20"><div class="ah">加購（可不選）</div>'+
 '<label class="'+(b?'on':'')+'"><input type="checkbox" data-add20="b2"'+(b?' checked':'')+'><span class="at"><b>第二本合看</b><small>給家人或伴侶，兩本一起對照看</small></span><span class="ap">＋'+fmt(A2)+'</span></label>'+
 '<label class="'+(q?'on':'')+'"><input type="checkbox" data-add20="q"'+(q?' checked':'')+'><span class="at"><b>單題深入問事</b><small>挑一件最想問的事，深入看</small></span><span class="ap">＋'+fmt(AQ)+'</span></label></div>'}
XS.addons20=addons;
var page=(location.pathname.split('/').pop()||'index.html');
XS.buyHTML=function(o){o=o||{};var cp=XS.coupon(),h=page==='index.html'?'chat.html':'pay.html';
 var head='<div class="nm20">玄樞閣完整命書</div><div class="sp20">完整 29 頁精編・深墨暖金手機精排版</div>';
 if(!cp){return '<div class="buy20">'+head+'<div class="pz20"><span class="lb">結緣價</span><s>'+fmt(LIST)+'</s><b>'+fmt(BASE)+'</b></div>'+promo()+
  '<div class="lw20"><div class="lt20">加入玄樞閣官方 LINE，領取首購折價券</div>'+lineBtn()+'<div class="qr20"><img src="assets/img/line_qr.png" alt="玄樞閣官方 LINE QR 碼"><div>用另一支手機掃 QR 碼<br>或在 LINE 搜尋 ID <b>@xuanshuge</b></div></div></div>'+
  '<a class="alt20" href="'+h+'" data-nocp>不加入 LINE，以結緣價 '+fmt(BASE)+' 購買</a>'+
  '<ul class="gets20"><li>完整 29 頁精編＋電子書，24 小時內寄出</li><li>一次付款・無自動續訂</li></ul></div>'}
 var add=XS.addonSum();
 return '<div class="buy20 ok">'+head+'<div class="cpok20">✓ 已領首購折價券・折抵 '+fmt(OFF)+'</div><div class="pz20"><span class="lb">券後價</span><s>'+fmt(BASE)+'</s><b>'+fmt(BASE-OFF)+'</b></div>'+promo()+addons()+
  '<a class="cta20" href="pay.html">立即解鎖完整命書・'+fmt(BASE-OFF+add)+'</a>'+
  '<ul class="gets20"><li>完整 29 頁精編＋電子書，24 小時內寄出</li><li>一次付款・無自動續訂</li></ul></div>'};
XS.renderBuy=function(){document.querySelectorAll('[data-buybox]').forEach(function(e){e.innerHTML=XS.buyHTML({href:e.dataset.href,label:e.dataset.label})});XS.renderPrice()};
XS.renderPrice=function(){var cp=XS.coupon();
 document.querySelectorAll('[data-price]').forEach(function(e){e.innerHTML=cp?'<span class="strike">'+fmt(BASE)+'</span> '+fmt(BASE-OFF):'<s style="font-size:13px;color:#8A8A8A;font-weight:500;margin-right:4px">'+fmt(LIST)+'</s>'+fmt(BASE)});
 document.querySelectorAll('[data-buynote]').forEach(function(e){e.innerHTML=cp?'<span class="save">已折抵 '+fmt(OFF)+' 首購券</span>':'結緣價 '+fmt(BASE)});
 document.querySelectorAll('.bbar [data-buy]').forEach(function(b){b.innerHTML=cp?'立即解鎖完整命書・'+fmt(XS.total20()):'看完整命書・'+fmt(BASE)});
 if(page==='index.html'){var p=document.getElementById('bbp'),a=document.getElementById('bbc');
  if(p&&a){if(cp){p.innerHTML='<s>'+fmt(BASE)+'</s> '+fmt(BASE-OFF);a.textContent='立即解鎖完整命書・'+fmt(XS.total20());a.href='pay.html'}
   else{p.innerHTML='<s>'+fmt(LIST)+'</s>'+fmt(BASE);var ch=null;try{ch=JSON.parse(localStorage.getItem('xs9_chat')||'null')}catch(e){}
    if(ch&&ch.done){a.textContent='查看我的完整命書';a.href='preview.html#buy'}else{a.textContent='免費問福伯';a.href='chat.html'}}}}
 document.querySelectorAll('.pl13').forEach(function(e){e.innerHTML=cp?'<span class="nw">完整命書 券後 '+fmt(BASE-OFF)+'</span>':'<span class="nw">完整命書 結緣價 '+fmt(BASE)+'</span>'});
};
XS.cpnSheet=function(){};
function claim(){XS.coupon(true);XS.track&&XS.track('line_coupon_claim',{});XS.renderBuy();XS.toast&&XS.toast('首購折價券已領取，折抵 '+fmt(OFF)+'，結帳 '+fmt(XS.total20()));
 var t=document.querySelector('[data-buybox]');if(t&&page!=='index.html')setTimeout(function(){t.scrollIntoView({behavior:'smooth',block:'center'})},80)}
XS.claim20=claim;
/* capture：攔下舊的領券抽屜與購買鈕，改走 LINE 綠色按鈕領券 */
document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;
 var lb=t.closest('[data-line20]');if(lb){e.preventDefault();e.stopImmediatePropagation();claim();return}
 var g=t.closest('[data-getcp]');if(g){e.preventDefault();e.stopImmediatePropagation();var bx=document.querySelector('[data-buybox] .linebtn20');if(bx){bx.scrollIntoView({behavior:'smooth',block:'center'});bx.focus()}return}
 var b=t.closest('.bbar [data-buy]');if(b&&!XS.coupon()){e.preventDefault();e.stopImmediatePropagation();var bx2=document.querySelector('[data-buybox]');if(bx2)bx2.scrollIntoView({behavior:'smooth',block:'center'});return}
},true);
document.addEventListener('change',function(e){var c=e.target;if(c&&c.dataset&&c.dataset.add20){XS.addon(c.dataset.add20,c.checked);XS.renderBuy();if(XS.payDraw20)XS.payDraw20()}});
function boot(){XS.renderBuy();document.querySelectorAll('[data-cd]').forEach(function(e){e.textContent=days()});
 /* 文字層保險：領券前不出現 690／300 元 */
 if(!XS.coupon()){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){if(/690|300\s*元/.test(n.nodeValue)&&!/2027|2032/.test(n.nodeValue)){n.nodeValue=n.nodeValue.replace(/NT\$690/g,'NT$990')}}}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
window.addEventListener('load',function(){setTimeout(boot,50)});
})();
