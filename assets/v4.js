/* 玄樞閣 v4 共用：訂單暫存、排盤（含藏干）、截止日、複製 LINE ID、固定底欄 */
(function(){
var V=window.SITE_VARS||{};
var DEMO={name:'蔡宜蓁',gender:'女',y:1994,m:7,d:18,hour:'14:30',unknown:false,love:'交往中',job:'上班族',jobQ:'做得比拿得多',focus:'工作要不要換',email:'yizhen.tsai@example.com',orderNo:'2026121600001'};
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
XS.fmtBirth=function(o){return o.y+'/'+o.m+'/'+o.d+(o.unknown?'・時辰未定':'・'+o.hour)};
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