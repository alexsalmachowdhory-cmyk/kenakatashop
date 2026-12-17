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
