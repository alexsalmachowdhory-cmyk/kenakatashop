/* Kena Kata Shop website extras: desktop top nav + footer.
   Mobile keeps the app bottom nav from app.js. */
(function(){
  function labels(){
    var bn=(typeof lang!=="undefined"&&lang==="bn");
    return bn?[["home","হোম"],["cats","ক্যাটাগরি"],["cart","কার্ট"],["wish","পছন্দ"],["account","অ্যাকাউন্ট"]]
             :[["home","Home"],["cats","Categories"],["cart","Cart"],["wish","Wishlist"],["account","Account"]];
  }
  function ensureChrome(){
    var app=document.getElementById("app");
    if(!app||!app.firstChild)return;
    if(!document.querySelector(".webNav")){
      var nav=document.createElement("div");nav.className="webNav";
      labels().forEach(function(it){
        var b=document.createElement("button");b.textContent=it[1];b.setAttribute("data-webnav",it[0]);
        b.onclick=function(){if(typeof go==="function")go(it[0])};
        nav.appendChild(b);
      });
      var header=app.querySelector(".header");
      if(header&&header.nextSibling)app.insertBefore(nav,header.nextSibling);
      else if(header)app.appendChild(nav);
      else app.insertBefore(nav,app.firstChild);
    }
    var cur=(typeof S!=="undefined"&&S.view)?S.view.kind:"home";
    document.querySelectorAll("[data-webnav]").forEach(function(b){
      b.classList.toggle("on",b.getAttribute("data-webnav")===cur);
    });
    if(!document.querySelector(".webFoot")){
      var f=document.createElement("div");f.className="webFoot";
      f.innerHTML="<b>Kena Kata Shop</b><br>"+
        ((typeof lang!=="undefined"&&lang==="bn")
          ?"সারা দেশে ডেলিভারি · ক্যাশ অন ডেলিভারি · বিকাশ / নগদ"
          :"Delivery across Bangladesh · Cash on Delivery · bKash / Nagad");
      app.appendChild(f);
    }
  }
  var obs=new MutationObserver(function(){ensureChrome()});
  function start(){
    var app=document.getElementById("app");
    if(app){obs.observe(app,{childList:true});ensureChrome()}
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);
  else start();
  /* Browser back: return to home view instead of leaving the shop */
  window.addEventListener("popstate",function(){
    if(typeof S!=="undefined"&&S.view&&S.view.kind!=="home"&&typeof go==="function")go("home");
  });
})();

/* ===== Website update system =====
   How to release an update safely (nothing breaks, no data loss):
   1) Change the files you need.  2) Bump the version in THREE places to the
   same new number: version.json, index.html (?v= queries + KK_WEB_VERSION).
   3) Upload changed files + version.json last.
   Open tabs then see the banner and reload fresh files. Cart, login and
   localStorage are never cleared by this system. */
(function(){
  var CURRENT=window.KK_WEB_VERSION||"1.0.0";
  var CHECK_EVERY_MS=3*60*1000;
  var shownFor=null;
  function isNewer(server,current){
    var a=String(server).split(".").map(function(n){return parseInt(n,10)||0});
    var b=String(current).split(".").map(function(n){return parseInt(n,10)||0});
    for(var i=0;i<Math.max(a.length,b.length);i++){
      if((a[i]||0)>(b[i]||0))return true;
      if((a[i]||0)<(b[i]||0))return false;
    }
    return false;
  }
  function showBanner(info){
    if(shownFor===info.version)return;
    try{if(sessionStorage.getItem("kk_update_dismissed")===info.version)return}catch(e){}
    shownFor=info.version;
    var old=document.getElementById("kkUpdateBanner");
    if(old)old.remove();
    var bn=(typeof lang==="undefined"||lang==="bn");
    var bar=document.createElement("div");
    bar.id="kkUpdateBanner";bar.className="kkUpdateBanner";bar.setAttribute("role","alert");
    var txt=document.createElement("div");txt.className="kkUpdateTxt";
    txt.innerHTML="<b>"+(bn?"নতুন version এসেছে — Update করুন":"New version available — please update")+
      " (v"+info.version+")</b>"+
      (info.message?"<span>"+String(info.message).replace(/</g,"&lt;")+"</span>":"")+
      "<span>"+(bn?"কার্ট ও লগইন ঠিক থাকবে, কিছু মুছবে না।":"Your cart and login will stay safe.")+"</span>";
    var btn=document.createElement("button");btn.className="kkUpdateBtn";
    btn.textContent=bn?"Update করুন":"Update now";
    btn.onclick=function(){
      /* Cache-busting reload: fresh index.html + fresh ?v= assets.
         localStorage (cart/login) is untouched. */
      var u=location.pathname+"?v="+encodeURIComponent(info.version)+"&t="+Date.now()+location.hash;
      location.replace(u);
    };
    var later=document.createElement("button");later.className="kkUpdateLater";
    later.textContent=bn?"পরে":"Later";
    later.onclick=function(){
      try{sessionStorage.setItem("kk_update_dismissed",info.version)}catch(e){}
      bar.remove();document.body.classList.remove("kkUpdateOpen");
    };
    bar.appendChild(txt);bar.appendChild(btn);bar.appendChild(later);
    document.body.appendChild(bar);
    document.body.classList.add("kkUpdateOpen");
  }
  function check(){
    if(location.protocol==="file:")return;
    fetch("version.json?t="+Date.now(),{cache:"no-store"})
      .then(function(r){return r.ok?r.json():null})
      .then(function(info){
        if(info&&info.version&&isNewer(info.version,CURRENT))showBanner(info);
      })
      .catch(function(){/* offline/server hiccup: shop keeps working as-is */});
  }
  setTimeout(check,2000);
  setInterval(check,CHECK_EVERY_MS);
  document.addEventListener("visibilitychange",function(){
    if(!document.hidden)check();
  });
})();

/* ===== APK download popup =====
   Shows on open, premium green+gold. Close = hidden for 3 days,
   Download click = hidden for 7 days (localStorage timestamp only;
   cart/login data is never touched). APK file sits in site root. */
(function(){
  var KEY="kk_apk_popup_dismissed_at";
  var DAY=24*60*60*1000;
  function snoozed(){
    try{
      var until=parseInt(localStorage.getItem(KEY)||"0",10);
      return until>Date.now();
    }catch(e){return false}
  }
  function snooze(days){
    try{localStorage.setItem(KEY,String(Date.now()+days*DAY))}catch(e){}
  }
  function show(){
    if(snoozed()||document.getElementById("kkApkPopup"))return;
    var bn=(typeof lang==="undefined"||lang==="bn");
    var ov=document.createElement("div");
    ov.id="kkApkPopup";ov.className="kkApkOverlay";
    var card=document.createElement("div");
    card.className="kkApkCard";card.setAttribute("role","dialog");
    card.setAttribute("aria-label",bn?"Kena Kata Shop App download করুন":"Download Kena Kata Shop App");
    var close=document.createElement("button");
    close.className="kkApkClose";close.textContent="✕";
    close.setAttribute("aria-label",bn?"বন্ধ করুন":"Close");
    var icon=document.createElement("img");
    icon.className="kkApkIcon";icon.src="icon.jpg";icon.alt="Kena Kata Shop";
    var title=document.createElement("div");title.className="kkApkTitle";
    title.textContent=bn?"Kena Kata Shop App download করুন":"Download the Kena Kata Shop App";
    var sub=document.createElement("div");sub.className="kkApkSub";
    sub.textContent=bn?"App-এ কেনাকাটা আরো সহজ ও দ্রুত — অর্ডার, কার্ট সব এক জায়গায়।"
                      :"Shopping is easier and faster in the app — orders and cart in one place.";
    var dl=document.createElement("a");
    dl.className="kkApkDownload";dl.href="Kena-Kata-Shop.apk";
    dl.setAttribute("download","Kena-Kata-Shop.apk");
    dl.textContent=bn?"📱 App Download করুন":"📱 Download App";
    var later=document.createElement("button");
    later.className="kkApkLater";later.textContent=bn?"পরে করব":"Maybe later";
    function dismiss(days){snooze(days);ov.remove()}
    close.onclick=function(){dismiss(3)};
    later.onclick=function(){dismiss(3)};
    ov.onclick=function(e){if(e.target===ov)dismiss(3)};
    dl.onclick=function(){snooze(7);setTimeout(function(){ov.remove()},600)};
    card.appendChild(close);card.appendChild(icon);card.appendChild(title);
    card.appendChild(sub);card.appendChild(dl);card.appendChild(later);
    ov.appendChild(card);
    document.body.appendChild(ov);
  }
  if(document.readyState==="loading")
    document.addEventListener("DOMContentLoaded",function(){setTimeout(show,1200)});
  else setTimeout(show,1200);
})();
