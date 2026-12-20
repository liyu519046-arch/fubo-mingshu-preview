/* 次要頁共用：訂單資料、預計時間、狀態 */
(function(){
var XP=window.XP={};
XP.o=function(){var o=Object.assign({orderNo:'2026121600001',pay:'credit',amount:990},XS.getOrDemo());return o};
XP.q=new URLSearchParams(location.search);
XP.hours=function(){var v=(window.SITE_VARS||{})['交付天數']||'24 小時',n=parseInt(v)||24;return /天/.test(v)?n*24:n};
XP.eta=function(){var d=new Date(Date.now()+XP.hours()*36e5),W='日一二三四五六',p=function(x){return (x<10?'0':'')+x};return (d.getMonth()+1)+'/'+d.getDate()+'（'+W[d.getDay()]+'）'+p(d.getHours())+':'+p(d.getMinutes())};
XP.PM={credit:'信用卡',atm:'超商代碼',cvs:'超商代碼'};
XP.fill=function(){var o=XP.o(),M={name:o.name,birth:XS.fmtBirth(o),email:o.email,orderNo:o.orderNo,pay:XP.PM[XP.q.get('pay')||o.pay]||'信用卡',gender:o.gender+'命',love:o.love,job:o.job};
 document.querySelectorAll('[data-o]').forEach(function(e){e.textContent=M[e.dataset.o]||''})};
document.addEventListener('DOMContentLoaded',function(){XP.fill();document.querySelectorAll('[data-eta]').forEach(function(e){e.textContent=XP.eta()})});
})();