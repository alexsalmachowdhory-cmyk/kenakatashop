// Kena Kata Shop — User app
(function(){
"use strict";
["contextmenu","dragstart","selectstart"].forEach(function(ev){document.addEventListener(ev,function(e){e.preventDefault();return false},true)});
document.addEventListener("selectionchange",function(){var s=window.getSelection&&window.getSelection();if(s&&s.rangeCount&&!s.isCollapsed)s.removeAllRanges()});
/* v1.8 touch animation: pressed spring + tilt + gold ripple  */
(function(){var SEL=".prod,.dealCard,.cat,.colCard,.voucherCard,.banner,.nav button,.chip,.payOpt button,.menuList button,.hbtn,.wishBtn,.btn,.cta,.collectBtn";
function clear(el){if(!el)return;el.classList.remove("touching");el.style.setProperty("--rx","0deg");el.style.setProperty("--ry","0deg")}
document.addEventListener("pointerdown",function(e){var el=e.target.closest?e.target.closest(SEL):null;if(!el)return;
 el.classList.add("touching");
 if(el.classList.contains("prod")||el.classList.contains("dealCard")){var r=el.getBoundingClientRect();
  var px=(e.clientX-r.left)/Math.max(r.width,1)-.5,py=(e.clientY-r.top)/Math.max(r.height,1)-.5;
  el.style.setProperty("--ry",(px*7).toFixed(2)+"deg");el.style.setProperty("--rx",(-py*7).toFixed(2)+"deg")}
 try{var host=el.classList.contains("prod")?(el.querySelector(".im")||el):el;host.classList.add("rippleHost");
  var hr=host.getBoundingClientRect(),d=Math.max(hr.width,hr.height)*2.2,rip=document.createElement("span");
  rip.className="goldRipple";rip.style.width=rip.style.height=d+"px";
  rip.style.left=(e.clientX-hr.left-d/2)+"px";rip.style.top=(e.clientY-hr.top-d/2)+"px";
  host.appendChild(rip);setTimeout(function(){rip.remove()},600)}catch(err){}
},{passive:true});
["pointerup","pointercancel","pointerleave"].forEach(function(ev){document.addEventListener(ev,function(e){var el=e.target.closest?e.target.closest(SEL):null;setTimeout(function(){clear(el)},90)},{passive:true})});
var __scrT=0,__scrRaf=0;document.addEventListener("scroll",function(){
  if(!__scrRaf)__scrRaf=requestAnimationFrame(function(){__scrRaf=0;document.body.classList.add("scrolling");document.querySelectorAll(".touching").forEach(clear)});
  clearTimeout(__scrT);__scrT=setTimeout(function(){document.body.classList.remove("scrolling")},140);
 },{passive:true,capture:true});
})();

var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var lang=localStorage.getItem("kk_lang")||"bn";
var T={
bn:{home:"হোম",cats:"ক্যাটাগরি",cart:"কার্ট",orders:"অর্ডার",account:"অ্যাকাউন্ট",search:"পণ্য খুঁজুন…",flash:"ফ্ল্যাশ সেল",allProd:"সব পণ্য",seeAll:"সব দেখুন",sold:"বিক্রি",addCart:"কার্টে যোগ করুন",buyNow:"এখনই কিনুন",wish:"উইশলিস্ট",checkout:"চেকআউট",placeOrder:"অর্ডার করুন",total:"মোট",subtotal:"সাবটোটাল",delivery:"ডেলিভারি চার্জ",discount:"ছাড়",voucher:"ভাউচার কোড",apply:"প্রয়োগ",login:"লগইন",register:"অ্যাকাউন্ট খুলুন",logout:"লগ আউট",name:"নাম",phone:"মোবাইল নম্বর",address:"ঠিকানা",district:"জেলা",password:"পাসওয়ার্ড",emailOrPhone:"Gmail অথবা মোবাইল নম্বর",cod:"ক্যাশ অন ডেলিভারি",reviews:"রিভিউ",writeReview:"রিভিউ দিন",stock:"স্টক",inStock:"স্টকে আছে",outStock:"স্টক শেষ",seller:"বিক্রেতা",qty:"পরিমাণ",emptyCart:"কার্ট খালি",emptyWish:"উইশলিস্ট খালি",noProd:"কোনো পণ্য পাওয়া যায়নি",sortLow:"দাম: কম → বেশি",sortHigh:"দাম: বেশি → কম",sortNew:"নতুন আগে",sortSold:"বেশি বিক্রি",saveAddr:"ঠিকানা সেভ করুন",myOrders:"আমার অর্ডার",cancelOrder:"অর্ডার বাতিল",addedCart:"কার্টে যোগ হয়েছে",orderDone:"অর্ডার হয়ে গেছে",loginFirst:"আগে লগইন করুন",setupPending:"সার্ভার সেটআপ বাকি আছে",setupText:"Admin নতুন Supabase account-e project baniye setup SQL chaliye Project URL + anon key bosale app chalu hobe.",noNet:"ইন্টারনেট নেই",retry:"আবার চেষ্টা করুন",endsIn:"শেষ হতে বাকি",freeDel:"ফ্রি ডেলিভারি",payInfo:"টাকা পাঠানোর নম্বর",senderNo:"যে নম্বর থেকে পাঠিয়েছেন",trx:"Transaction ID",screenshot:"পেমেন্ট স্ক্রিনশট",optional:"ঐচ্ছিক"},
en:{home:"Home",cats:"Categories",cart:"Cart",orders:"Orders",account:"Account",search:"Search products…",flash:"Flash Sale",allProd:"All Products",seeAll:"See all",sold:"sold",addCart:"Add to Cart",buyNow:"Buy Now",wish:"Wishlist",checkout:"Checkout",placeOrder:"Place Order",total:"Total",subtotal:"Subtotal",delivery:"Delivery charge",discount:"Discount",voucher:"Voucher code",apply:"Apply",login:"Login",register:"Create account",logout:"Log out",name:"Name",phone:"Mobile number",address:"Address",district:"District",password:"Password",emailOrPhone:"Gmail or mobile number",cod:"Cash on Delivery",reviews:"Reviews",writeReview:"Write a review",stock:"Stock",inStock:"In stock",outStock:"Out of stock",seller:"Seller",qty:"Quantity",emptyCart:"Cart is empty",emptyWish:"Wishlist is empty",noProd:"No products found",sortLow:"Price: low → high",sortHigh:"Price: high → low",sortNew:"Newest first",sortSold:"Best selling",saveAddr:"Save address",myOrders:"My Orders",cancelOrder:"Cancel order",addedCart:"Added to cart",orderDone:"Order placed",loginFirst:"Please login first",setupPending:"Server setup pending",setupText:"Admin needs to create the Supabase project, run setup SQL and add Project URL + anon key.",noNet:"No internet",retry:"Retry",endsIn:"Ends in",freeDel:"Free delivery",payInfo:"Payment number",senderNo:"Sender number",trx:"Transaction ID",screenshot:"Payment screenshot",optional:"optional"}};
function t(k){return (T[lang]&&T[lang][k])||T.bn[k]||k}
var S={view:{kind:"home"},settings:{},cats:[],products:[],banners:[],me:null,profile:null,cart:JSON.parse(localStorage.getItem("kk_cart")||"[]"),wish:[],orders:[],bannerIdx:0,sort:"new",catId:null,query:"",voucher:null,payMethod:"cod",detailQty:1,detailVar:"",detailImg:0,flashEnd:null,tab:"foryou",vouchers:[],collected:JSON.parse(localStorage.getItem("kk_vouchers")||"[]"),maxPrice:0,coDistrict:""};
function saveCart(){localStorage.setItem("kk_cart",JSON.stringify(S.cart))}
function toast(m){var el=$("toast");el.textContent=m;el.classList.add("show");clearTimeout(el._t);el._t=setTimeout(function(){el.classList.remove("show")},2600)}
function money(n){return "৳"+Number(n||0).toLocaleString("en-IN")}
function offPct(p){if(!p.compare_price||p.compare_price<=p.price)return 0;return Math.round((1-p.price/p.compare_price)*100)}
function imgUrl(path){return path?SB.publicUrl("product-images",path):""}
function prodImg(p){return p.images&&p.images.length?imgUrl(p.images[0]):""}
function starSvg(fill){return '<svg viewBox="0 0 24 24" fill="'+(fill?"currentColor":"none")+'" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z"/></svg>'}
function stars(r){r=Math.round(Number(r)||0);var s='<span class="stars">';for(var i=0;i<5;i++)s+='<span class="'+(i<r?"":"dim")+'">'+starSvg(i<r)+"</span>";return s+"</span>"}
function each(sel,fn,root){Array.prototype.forEach.call((root||document).querySelectorAll(sel),fn)}
function cartCount(){return S.cart.reduce(function(a,c){return a+c.qty},0)}
function cartSubtotal(){return S.cart.reduce(function(a,c){return a+c.price*c.qty},0)}
function isDhaka(d){d=String(d||"").trim();return d==="ঢাকা"||d.toLowerCase()==="dhaka"}
function deliveryZoneCharge(district){var dh=Number(S.settings.delivery_dhaka);if(isNaN(dh))dh=80;var out=Number(S.settings.delivery_outside);if(isNaN(out))out=160;return isDhaka(district)?Math.max(0,dh):Math.max(0,out)}
function currentDistrict(){return S.coDistrict||(S.profile&&S.profile.district)||""}
function deliveryLabel(district){var d=district==null?currentDistrict():district;return lang==="bn"?(isDhaka(d)?"ডেলিভারি (ঢাকার ভিতরে)":"ডেলিভারি (ঢাকার বাইরে)"):(isDhaka(d)?"Delivery (Inside Dhaka)":"Delivery (Outside Dhaka)")}
function deliveryCharge(district){var free=Number(S.settings.free_delivery_over||0);if(free>0&&cartSubtotal()>=free)return 0;return S.cart.length?deliveryZoneCharge(district==null?currentDistrict():district):0}
function voucherDiscount(){if(!S.voucher)return 0;var sub=cartSubtotal();if(sub<Number(S.voucher.min_order||0))return 0;var d=S.voucher.discount_type==="percent"?Math.round(sub*Number(S.voucher.value)/100):Number(S.voucher.value);if(S.voucher.max_discount)d=Math.min(d,Number(S.voucher.max_discount));return Math.min(d,sub)}
function codChargeSetting(){var v=Number(S.settings.cod_charge);return isNaN(v)?20:Math.max(0,v)}
function codChargeFor(method){return method==="cod"?codChargeSetting():0}
function codCharge(){return codChargeFor(S.payMethod)}
function codChargeOf(o){if(o&&o.cod_charge!=null&&o.cod_charge!=="")return Number(o.cod_charge)||0;return o&&o.payment_method==="cod"?codChargeSetting():0}
function cartTotal(){return Math.max(0,cartSubtotal()+deliveryCharge()-voucherDiscount())}
function checkoutTotal(){return cartTotal()+codCharge()}
function qtyTap(el){var now=Date.now();if(el._qtyLock&&now-el._qtyLock<220)return false;el._qtyLock=now;return true}
function qtyPop(el){if(!el)return;el.classList.remove("qtyPop");void el.offsetWidth;el.classList.add("qtyPop")}
// pure helpers (tests)
function discountCalc(sub,v){if(!v)return 0;if(sub<Number(v.min_order||0))return 0;var d=v.discount_type==="percent"?Math.round(sub*Number(v.value)/100):Number(v.value);if(v.max_discount)d=Math.min(d,Number(v.max_discount));return Math.min(d,sub)}
window.__kk={discountCalc:discountCalc,offPct:offPct,codCalc:function(method,setting){var v=Number(setting);if(isNaN(v))v=20;return method==="cod"?Math.max(0,v):0},deliveryCalc:function(district,dh,out,sub,free){if(free>0&&sub>=free)return 0;var d=String(district||"").trim();return (d==="ঢাকা"||d.toLowerCase()==="dhaka")?dh:out}};

function svgIc(d,fill){return '<svg viewBox="0 0 24 24" width="24" height="24" fill="'+(fill||"none")+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+d+"</svg>"}
var IC={
 home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
 msg:'<path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12z"/><circle cx="8.5" cy="12" r=".6" fill="currentColor"/><circle cx="12" cy="12" r=".6" fill="currentColor"/><circle cx="15.5" cy="12" r=".6" fill="currentColor"/>',
 cart:'<circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M2 3h3l2.6 12.5a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L20.5 7H6"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-5.5 8-5.5s6.5 1.5 8 5.5"/>',
 cam:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="14" r="3.5"/>',
 scan:'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M3 12h18"/>',
 heart:'<path d="M12 20.5C7 16.5 3 13.3 3 9.3A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 3.3c0 4-4 7.2-9 11.2z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.6-4.6"/>',
 bag:'<path d="M5 8h14l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.8H8a1.8 1.8 0 0 1-1.8-1.8z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/>',
 grid:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 box:'<path d="M3.5 8 12 3.5 20.5 8v8L12 20.5 3.5 16z"/><path d="M3.5 8 12 12.5 20.5 8M12 12.5v8"/>',
 truck:'<path d="M2.5 6h12v11h-12zM14.5 10h4l3 3.5V17h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>',
 shield:'<path d="M12 3 5 5.8v5.4c0 4.6 3 7.8 7 9.8 4-2 7-5.2 7-9.8V5.8z"/><path d="m9 11.8 2.2 2.2L15.4 9.6"/>',
 ret:'<path d="M4 9a8 8 0 1 1-1 6"/><path d="M3.5 4.5V9H8"/>',
 ticket:'<path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2.5a2.5 2.5 0 0 0 0 5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2.5a2.5 2.5 0 0 0 0-5z"/><path d="M13.5 7v2M13.5 11v2M13.5 15v2"/>',
 bolt:'<path d="M13 2.5 4.5 13.5H11L9.8 21.5 18.5 10H12z"/>',
 chev:'<path d="m9 5 7 7-7 7"/>',
 chevD:'<path d="m5 9 7 7 7-7"/>',
 arrow:'<path d="M4 12h15M13.5 6l6 6-6 6"/>',
 store:'<path d="M4 10v10h16V10M3 6.5 5 3h14l2 3.5a3.4 3.4 0 0 1-6.8.4 3.4 3.4 0 0 1-6.4 0A3.4 3.4 0 0 1 3 6.5z"/><path d="M9.5 20v-5.5h5V20"/>',
 cash:'<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="3"/><path d="M6 9.5h.01M18 14.5h.01"/>',
 phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
 copy:'<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/>',
 trash:'<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 11v5M14 11v5"/>',
 check:'<path d="m4.5 12.5 5 5L19.5 7"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="12" cy="15.5" r="1.4"/>',
 eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
 eyeOff:'<path d="M4 4l16 16M9.9 6.2A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17.6 17.6 0 0 1-3.2 3.7M6 8.2A16.9 16.9 0 0 0 2.5 12S6 18.5 12 18.5c1.2 0 2.3-.3 3.3-.7"/>',
 mail:'<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
 pin:'<path d="M12 21s-6.5-5.3-6.5-10.3a6.5 6.5 0 0 1 13 0C18.5 15.7 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.3"/>',
 spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
 shirt:'<path d="M8.5 4 3.5 7.5 6 11l2-1v10h8V10l2 1 2.5-3.5L15.5 4a3.5 3.5 0 0 1-7 0z"/>',
 chip:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3"/>',
 beauty:'<path d="M10 21v-8h4v8zM9 13V8.5h6V13M10.5 8.5V5.8c0-1.2 3-2 3-2v4.7"/>',
 toy:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a13 13 0 0 1 0 17M3.8 9h16.4M3.8 15h16.4"/>',
 food:'<path d="M7 3v7M4.5 3v4a2.5 2.5 0 0 0 5 0V3M7 12.5V21M17.5 3c-1.8 1.6-2.5 4.4-2.5 7 0 2 .8 3 2.5 3v8M17.5 3v18"/>',
 sport:'<circle cx="12" cy="12" r="8.5"/><path d="M12 8l3 2.2-1.1 3.6h-3.8L9 10.2zM12 3.5V8M20 9.5l-5 .7M17.5 18.5l-3.6-4.7M6.5 18.5l3.6-4.7M4 9.5l5 .7"/>',
 book:'<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.7A1.7 1.7 0 0 0 5 19.7z"/><path d="M5 18.5V4.5M19 18v3H6.5"/>',
 kids:'<circle cx="12" cy="9" r="5"/><path d="M12 4c.5-1.4 1.8-2 3-1.6M6.5 21c.8-3.4 3-4.8 5.5-4.8s4.7 1.4 5.5 4.8"/><circle cx="10" cy="9" r=".5" fill="currentColor"/><circle cx="14" cy="9" r=".5" fill="currentColor"/>',
 logout:'<path d="M14 4h4.5A1.5 1.5 0 0 1 20 5.5v13A1.5 1.5 0 0 1 18.5 20H14M10 8l-4 4 4 4M6 12h10"/>'};
function ic(name){return '<span class="icn">'+svgIc(IC[name]||IC.bag)+"</span>"}
var CAT_ICON={Fashion:"shirt",Electronics:"chip",Beauty:"beauty","Home & Living":"home",Toys:"toy",Food:"food",Sports:"sport",Books:"book",Kids:"kids",Others:"bag"};
var CAT_TINT=["#E2EEE6|#0B3D2E","#F3E9C8|#8A6D10","#E2EEE6|#14503C","#F7F3EA|#0B3D2E","#F3E9C8|#8A6D10","#E2EEE6|#0B3D2E","#F7F3EA|#14503C","#F3E9C8|#8A6D10","#E2EEE6|#14503C","#F7F3EA|#0B3D2E"];
function catIcon(c){return IC[CAT_ICON[c.name_en]||"bag"]||IC.bag}
var CAT_PHOTO={
 Fashion:"https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=80&auto=format&fit=crop",
 Electronics:"https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500&q=80&auto=format&fit=crop",
 Beauty:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&q=80&auto=format&fit=crop",
 "Home & Living":"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&q=80&auto=format&fit=crop",
 Toys:"https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=500&q=80&auto=format&fit=crop",
 Food:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80&auto=format&fit=crop",
 Sports:"https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&q=80&auto=format&fit=crop",
 Books:"https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&q=80&auto=format&fit=crop",
 Kids:"https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=500&q=80&auto=format&fit=crop",
 Others:"https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&q=80&auto=format&fit=crop"};
function catPhoto(c){return CAT_PHOTO[c.name_en]||CAT_PHOTO.Others}
var COLLECTIONS=[
 {key:"new",bn:"নতুন এসেছে",en:"New Arrival",subBn:"সদ্য যোগ হওয়া পণ্য",subEn:"Freshly added picks",img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700&q=80&auto=format&fit=crop"},
 {key:"best",bn:"সেরা বিক্রি",en:"Best Seller",subBn:"সবচেয়ে জনপ্রিয়",subEn:"Most loved by shoppers",img:"https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=700&q=80&auto=format&fit=crop"},
 {key:"under",bn:"৳৯৯৯-এর নিচে",en:"Under \u09f3999",subBn:"কম দামে সেরা ডিল",subEn:"Great deals, small price",img:"https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=700&q=80&auto=format&fit=crop"}];
function collectionCards(){
 return '<div class="colRow">'+COLLECTIONS.map(function(c){
  return '<div class="colCard" data-collection="'+c.key+'"><img src="'+c.img+'" loading="lazy" decoding="async" width="224" height="284" alt="" onerror="this.remove()"><div class="colOv"><div class="colT">'+(lang==="bn"?c.bn:c.en)+'</div><div class="colS">'+(lang==="bn"?c.subBn:c.subEn)+'</div><span class="colGo">'+(lang==="bn"?"দেখুন":"Shop")+svgIc(IC.arrow)+'</span></div></div>'}).join("")+"</div>";
}

function header(showSearch){
  var h='<div class="header"><div class="row">';
  if(S.view.kind!=="home")h+='<button class="backBtn" id="backBtn" aria-label="back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg></button>';
  h+='<div class="logo"><span class="logoMark">KK</span><span class="lt">Kena Kata <span>Shop</span><small>'+(lang==="bn"?"প্রিমিয়াম কেনাকাটা":"Premium Shopping")+'</small></span></div><div style="flex:1"></div>';
  h+='<button class="hbtn" id="wishBtn">'+svgIc(IC.heart)+(S.wish.length?'<span class="badge">'+S.wish.length+"</span>":"")+"</button>";
  h+='<button class="hbtn" id="langBtn" style="font-size:13px;font-weight:800">'+(lang==="bn"?"EN":"বাং")+"</button></div>";
  if(showSearch!==false){
    h+='<div class="searchRow"><div class="search"><span class="sIc">'+svgIc(IC.search)+'</span><input id="q" placeholder="'+t("search")+'" value="'+esc(S.query)+'"><button class="camBtn" id="camBtn" aria-label="camera">'+svgIc(IC.cam)+'</button><button class="goBtn" id="qBtn">'+(lang==="bn"?"খুঁজুন":"Search")+"</button></div></div>";
  }
  h+="</div>";
  return h;
}
function nav(){
  var k=S.view.kind;
  var items=[["home",IC.home,lang==="bn"?"হোম":"Home"],["messages",IC.msg,lang==="bn"?"মেসেজ":"Messages"],["cart",IC.cart,t("cart")],["account",IC.user,t("account")]];
  return '<div class="nav">'+items.map(function(it){
    var on=(k===it[0]||(it[0]==="account"&&(k==="orders"||k==="wish"||k==="auth"||k==="cats")));
    return '<button data-nav="'+it[0]+'" class="'+(on?"on":"")+'"><span class="ni">'+svgIc(it[1])+"</span>"+it[2]+(it[0]==="cart"&&cartCount()?'<span class="badge" style="right:24%">'+cartCount()+"</span>":"")+"</button>";
  }).join("")+"</div>";
}
function catName(p){var c=S.cats.filter(function(x){return x.id===p.category_id})[0];return c?(lang==="bn"?(c.name_bn||c.name_en):(c.name_en||c.name_bn)):""}
function prodCard(p){
  var off=offPct(p);
  var freeOver=Number(S.settings.free_delivery_over||0);
  var freeDel=freeOver>0&&Number(p.price)>=freeOver;
  return '<div class="prod" data-prod="'+p.id+'"><div class="im">'+(prodImg(p)?'<img src="'+esc(prodImg(p))+'" loading="lazy" decoding="async" width="400" height="400">':'<div class="noimg">'+svgIc(IC.bag)+"</div>")+
   (off?'<span class="chipOff">-'+off+'%</span>':"")+(freeDel?'<span class="chipFree">'+svgIc(IC.truck)+t("freeDel")+"</span>":"")+"</div>"+
   '<div class="bd">'+(catName(p)?'<div class="pcat">'+esc(catName(p))+"</div>":"")+'<div class="nm">'+esc(p.name)+'</div>'+
   '<div class="price">'+money(p.price)+(off?'<span class="old">'+money(p.compare_price)+'</span><span class="off">-'+off+"%</span>":"")+"</div>"+
   prodMeta(p)+"</div></div>";
}
function prodMeta(p){var r=Number(p.rating)||0,s=Number(p.sold_count)||0;if(!r&&!s)return "";
  return '<div class="meta">'+(r?'<span class="star">'+starSvg(true)+"</span>"+r.toFixed(1)+(p.review_count?" ("+p.review_count+")":""):"")+(r&&s?" · ":"")+(s?fmtSold(s)+" "+t("sold"):"")+"</div>"}
function dealCard(p){
  var off=offPct(p);
  return '<div class="dealCard" data-prod="'+p.id+'"><div class="dim">'+(prodImg(p)?'<img src="'+esc(prodImg(p))+'" loading="lazy" decoding="async" width="400" height="400">':'<div class="noimg">'+svgIc(IC.bag)+"</div>")+"</div>"+
   '<div class="db"><span class="dp">'+money(p.price)+"</span>"+(off?'<span class="doff">-'+off+"%</span>":"")+"</div></div>";
}
function fmtSold(n){n=Number(n)||0;if(n>=1000)return (n/1000).toFixed(1).replace(/\.0$/,"")+"k";return String(n)}
function flyToCart(fromEl){
  try{
    var navBtn=document.querySelector('[data-nav="cart"]');
    var tx=window.innerWidth-52,ty=window.innerHeight-42;
    if(navBtn){var r=navBtn.getBoundingClientRect();tx=r.left+r.width/2;ty=r.top+14}
    var sx=window.innerWidth/2,sy=window.innerHeight-70;
    if(fromEl){var fr=fromEl.getBoundingClientRect();sx=fr.left+fr.width/2;sy=fr.top+fr.height/2}
    var dot=document.createElement("div");dot.className="flyDot";
    dot.style.left=(sx-10)+"px";dot.style.top=(sy-10)+"px";document.body.appendChild(dot);
    requestAnimationFrame(function(){requestAnimationFrame(function(){
      dot.style.left=(tx-10)+"px";dot.style.top=(ty-10)+"px";dot.style.transform="scale(.35)";dot.style.opacity=".65";
    })});
    setTimeout(function(){dot.remove();
      var b=document.querySelector('.nav .badge');if(b){b.classList.remove("bounce");void b.offsetWidth;b.classList.add("bounce")}
    },660);
  }catch(e){}
}
function confettiBurst(box){
  if(!box)return;var colors=["#C9A227","#E7C766","#0B3D2E","#2E6B52","#F7F3EA"];
  for(var i=0;i<26;i++){var c=document.createElement("span");c.className="confetti";
    c.style.left=(4+Math.random()*92)+"%";c.style.background=colors[i%colors.length];
    c.style.animationDelay=(Math.random()*.18)+"s";box.appendChild(c);
    (function(el){setTimeout(function(){el.remove()},1300)})(c);}
}
function bindCommon(){
  each("[data-nav]",function(el){el.onclick=function(){go(el.getAttribute("data-nav"))}});
  each("[data-prod]",function(el){el.onclick=function(){openProduct(el.getAttribute("data-prod"))}});
  var b=$("backBtn");if(b)b.onclick=function(){go("home")};
  var c=$("cartBtn");if(c)c.onclick=function(){go("cart")};
  var w=$("wishBtn");if(w)w.onclick=function(){go("wish")};
  var l=$("langBtn");if(l)l.onclick=function(){lang=lang==="bn"?"en":"bn";localStorage.setItem("kk_lang",lang);render()};
  var q=$("q");if(q){q.onkeydown=function(e){if(e.key==="Enter")doSearch()};$("qBtn").onclick=doSearch}
  var cam=$("camBtn");if(cam)cam.onclick=function(){toast(lang==="bn"?"ছবি দিয়ে খোঁজা শীঘ্রই আসছে":"Photo search coming soon")};
}
function doSearch(){S.maxPrice=0;S.query=$("q").value.trim();S.view={kind:"list"};render()}
function go(kind){S.view={kind:kind};window.scrollTo(0,0);render();
  if(kind==="orders")loadOrders(); if(kind==="wish")loadWish();}
function render(){
  var __y=window.scrollY||0;
  var k=S.view.kind;
  if(k==="home")renderHome();else if(k==="cats")renderCats();else if(k==="list")renderList();
  else if(k==="detail")renderDetail();else if(k==="cart")renderCart();else if(k==="checkout")renderCheckout();
  else if(k==="orders")renderOrders();else if(k==="wish")renderWish();else if(k==="account")renderAccount();
  else if(k==="auth")renderAuth();else if(k==="messages")renderMessages();
  bindCommon();
  if(__y>0)requestAnimationFrame(function(){window.scrollTo(0,__y)});
}
function bannerHtml(){
  var shop=esc(S.settings.shop_name||"Kena Kata Shop");
  if(!S.banners.length)return '<div class="banner"><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80&auto=format&fit=crop" alt=""><div class="bt"><div class="eyebrow">'+(lang==="bn"?"নতুন কালেকশন":"New Collection")+'</div><div class="bh">'+(lang==="bn"?"যত্নে বাছাই করা<br>সেরা পণ্য":"Thoughtfully chosen,<br>beautifully priced")+'</div><div class="bs">'+shop+" · "+(lang==="bn"?"সারা দেশে ডেলিভারি":"Delivery across Bangladesh")+'</div><button class="cta" id="heroCta">'+(lang==="bn"?"কেনাকাটা শুরু করুন":"Start shopping")+svgIc(IC.arrow)+"</button></div></div>";
  var b=S.banners[S.bannerIdx%S.banners.length];
  return '<div class="banner" id="bannerBox">'+(b.image_path?'<img id="bannerImg" width="1200" height="464" decoding="async" src="'+esc(imgUrl(b.image_path))+'">':"")+'<div class="bt"><div class="eyebrow">'+shop+'</div><div class="bh" id="bannerTitle">'+esc(b.title||"")+"</div></div></div><div class=\"dots\" id=\"bannerDots\">"+S.banners.map(function(_,i){return '<i class="'+(i===S.bannerIdx%S.banners.length?"on":"")+'"></i>'}).join("")+"</div>";
}
function flashCountdown(){
  var end=S.settings.flash_sale_end?new Date(S.settings.flash_sale_end):null;
  if(!end||isNaN(end)) {end=new Date();end.setHours(23,59,59,999)}
  var ms=Math.max(0,end-Date.now());var h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000);
  return [h,m,s].map(function(x){return String(x).padStart(2,"0")}).join(":");
}
function catTile(c,i){
  var nm=lang==="bn"?(c.name_bn||c.name_en):(c.name_en||c.name_bn);
  return '<div class="cat" data-cat="'+c.id+'"><img src="'+catPhoto(c)+'" loading="lazy" decoding="async" width="224" height="284" alt="" onerror="this.remove()"><div class="catOv"><span class="catIc">'+svgIc(catIcon(c))+'</span><span class="catNm">'+esc(nm)+'</span><span class="catLine"></span></div></div>';
}
function voucherCard(){
  var freeOver=Number(S.settings.free_delivery_over||1000);
  return '<div class="voucherCard"><span class="vOrn vOrn1"></span><span class="vOrn vOrn2"></span><span class="vShine"></span>'+
   '<div class="vMain"><div class="eyebrow">'+(lang==="bn"?"সদস্য অফার":"Member Offer")+'</div>'+
   '<div class="vt">'+(lang==="bn"?"স্বাগতম অফার":"Welcome Offer")+'<b>15% OFF</b></div>'+
   '<div class="vSub">'+(lang==="bn"?"সর্বোচ্চ ৳100 ছাড় · নতুন ব্যবহারকারীর জন্য":"Up to \u09f3100 off · New user exclusive")+'</div>'+
   '<div class="vSub2">'+money(freeOver)+'+ '+(lang==="bn"?"অর্ডারে ফ্রি ডেলিভারি":"orders get free delivery")+'</div>'+
   '<a class="shopMore vMore" id="moreVoucher">'+(lang==="bn"?"সব ভাউচার দেখুন":"View all vouchers")+svgIc(IC.chev)+"</a></div>"+
   '<div class="vPerf"></div>'+
   '<div class="vSide"><span class="vTicketIc">'+svgIc(IC.ticket)+'</span><button class="collectBtn" id="collectAll">'+(lang==="bn"?"সংগ্রহ করুন":"Collect")+"</button></div></div>";
}
function openVouchers(){
  var m=$("modal");
  var body;
  if(!S.me)body='<p class="mut">'+(lang==="bn"?"ভাউচার সংগ্রহ করতে আগে লগইন করুন।":"Login to collect vouchers.")+'</p><button class="btn" id="vLogin">'+t("login")+"</button>";
  else if(!S.vouchers.length)body='<p class="mut">'+(lang==="bn"?"এখন কোনো ভাউচার নেই। Admin ভাউচার দিলে এখানে দেখা যাবে।":"No vouchers right now. Admin vouchers will appear here.")+"</p>";
  else body=S.vouchers.map(function(v){
    var got=S.collected.indexOf(v.code)>-1;
    var desc=v.discount_type==="percent"?(v.value+"% "+t("discount")):(money(v.value)+" "+t("discount"));
    return '<div class="vRow"><div><b>'+esc(v.code)+'</b><div class="mut">'+desc+(v.min_order?" · "+(lang==="bn"?"সর্বনিম্ন অর্ডার ":"Min order ")+money(v.min_order):"")+'</div></div>'+
     '<button class="btn btnSm '+(got?"btn2":"")+'" data-collect="'+esc(v.code)+'" '+(got?"disabled":"")+">"+(got?(lang==="bn"?"সংগৃহীত":"Collected"):(lang==="bn"?"সংগ্রহ":"Collect"))+"</button></div>"}).join("");
  m.innerHTML='<div class="modalBg" id="modalBg"><div class="modalBox"><div class="grab"></div><div class="eyebrow">'+(lang==="bn"?"অফার":"Offers")+'</div><h3>'+(lang==="bn"?"আমার ভাউচার":"My Vouchers")+'</h3>'+body+'<button class="btn btn3" id="modalClose">'+(lang==="bn"?"বন্ধ করুন":"Close")+"</button></div></div>";
  $("modalClose").onclick=closeModal;
  $("modalBg").onclick=function(e){if(e.target.id==="modalBg")closeModal()};
  var vl=$("vLogin");if(vl)vl.onclick=function(){closeModal();go("auth")};
  each("[data-collect]",function(el){el.onclick=function(){
    var code=el.getAttribute("data-collect");
    if(S.collected.indexOf(code)<0)S.collected.push(code);
    localStorage.setItem("kk_vouchers",JSON.stringify(S.collected));
    if(navigator.clipboard)navigator.clipboard.writeText(code);
    toast(code+" "+(lang==="bn"?"কপি হয়েছে":"copied"));confettiBurst(document.querySelector(".modalBox"));setTimeout(openVouchers,650);
  }});
}
function closeModal(){$("modal").innerHTML=""}
function renderHome(){
  var flash=S.products.filter(function(p){return p.is_flash});
  var deals=S.products.filter(function(p){return offPct(p)>0}).sort(function(a,b){return offPct(b)-offPct(a)}).slice(0,10);
  if(!deals.length)deals=S.products.slice(0,10);
  var h=header();
  h+='<div class="wrap">';
  h+='<div style="margin-top:6px">'+bannerHtml()+"</div>";
  h+=collectionCards();
  h+='<div class="sec"><div><div class="eyebrow">'+(lang==="bn"?"বিভাগ":"Browse")+'</div><h3>'+t("cats")+'</h3></div><a id="catsMore">'+t("seeAll")+svgIc(IC.chev)+'</a></div><div class="cats">'+S.cats.slice(0,10).map(catTile).join("")+"</div>";
  h+=voucherCard();
  if(deals.length)h+='<div class="sec"><div><div class="eyebrow">'+(lang==="bn"?"আজকের বাছাই":"Today")+'</div><h3>'+(lang==="bn"?"সেরা ডিল":"Curated Deals")+'</h3></div><a id="dealsMore">'+t("seeAll")+svgIc(IC.chev)+'</a></div><div class="dealsRow">'+deals.map(dealCard).join("")+"</div>";
  if(flash.length){
    var cd=flashCountdown().split(":");
    h+='<div class="flash"><div class="flashHead"><div><div class="eyebrow">'+(lang==="bn"?"সীমিত সময়":"Limited Time")+'</div><h3><span class="bolt">'+svgIc(IC.bolt)+"</span>"+t("flash")+'</h3></div><div class="cdBoxes" id="cdBoxes"><i>'+cd[0]+"</i><em>:</em><i>"+cd[1]+"</i><em>:</em><i>"+cd[2]+'</i></div></div><div class="hscroll">'+flash.map(prodCard).join("")+"</div></div>";
  }
  h+='<div class="sec"><div><div class="eyebrow">'+(lang==="bn"?"কালেকশন":"Collection")+'</div><h3>'+t("allProd")+'</h3></div><a id="seeAll">'+t("seeAll")+svgIc(IC.chev)+"</a></div>";
  h+=S.products.length?'<div class="grid">'+S.products.slice(0,30).map(prodCard).join("")+"</div>"
    :'<div class="empty"><div class="ei">'+svgIc(IC.bag)+'</div><b>'+t("noProd")+'</b><p>'+(lang==="bn"?"শীঘ্রই নতুন পণ্য আসছে — ক্যাটাগরি ঘুরে দেখুন, ভাউচার সংগ্রহ করে রাখুন।":"New products coming soon — browse categories and collect your voucher.")+"</p></div>";
  h+='<div class="trustRow" style="margin:34px 0 0"><span>'+svgIc(IC.shield)+(lang==="bn"?"নিরাপদ পেমেন্ট":"Safe Payment")+'</span><span>'+svgIc(IC.truck)+(lang==="bn"?"দ্রুত ডেলিভারি":"Fast Delivery")+'</span><span>'+svgIc(IC.ret)+(lang==="bn"?"সহজ রিটার্ন":"Easy Return")+"</span></div>";
  h+="</div>"+nav();
  $("app").innerHTML=h;
  each("[data-cat]",function(el){el.onclick=function(){S.catId=el.getAttribute("data-cat");S.query="";S.maxPrice=0;S.view={kind:"list"};render()}});
  each("[data-collection]",function(el){el.onclick=function(){var k=el.getAttribute("data-collection");S.catId=null;S.query="";S.maxPrice=k==="under"?999:0;S.sort=k==="best"?"sold":(k==="under"?"low":"new");S.view={kind:"list"};render()}});
  var ca=$("collectAll");if(ca)ca.onclick=openVouchers;
  var mv=$("moreVoucher");if(mv)mv.onclick=openVouchers;
  var hc=$("heroCta");if(hc)hc.onclick=function(){S.catId=null;S.query="";S.maxPrice=0;S.view={kind:"list"};render()};
  var sa=$("seeAll");if(sa)sa.onclick=function(){S.catId=null;S.query="";S.maxPrice=0;S.view={kind:"list"};render()};
  var cm=$("catsMore");if(cm)cm.onclick=function(){go("cats")};
  var dm=$("dealsMore");if(dm)dm.onclick=function(){S.catId=null;S.query="";S.maxPrice=0;S.sort="sold";S.view={kind:"list"};render()};
  clearInterval(window.__cdT);window.__cdT=setInterval(function(){
    var el=$("cdBoxes");if(!el){clearInterval(window.__cdT);return}
    var c=flashCountdown().split(":"),bs=el.querySelectorAll("i");for(var i=0;i<3;i++)if(bs[i]&&bs[i].textContent!==c[i])bs[i].textContent=c[i];
  },1000);
  clearInterval(window.__bnT);if(S.banners.length>1)window.__bnT=setInterval(function(){
    if(S.view.kind!=="home"){clearInterval(window.__bnT);return}
    if(document.hidden||document.body.classList.contains("scrolling"))return;
    S.bannerIdx=(S.bannerIdx+1)%S.banners.length;var b=S.banners[S.bannerIdx];
    var im=$("bannerImg"),ti=$("bannerTitle"),dt=$("bannerDots");
    if(im&&b.image_path){im.classList.add("bnFade");var nu=imgUrl(b.image_path);var pre=new Image();pre.onload=function(){im.src=nu;requestAnimationFrame(function(){im.classList.remove("bnFade")})};pre.src=nu}
    if(ti)ti.textContent=b.title||"";
    if(dt)Array.prototype.forEach.call(dt.children,function(d,i){d.className=i===S.bannerIdx?"on":""});
  },4000);
}
function renderMessages(){
  var notice=S.settings.notice||"";
  var faqs=lang==="bn"?[
   ["অর্ডার কীভাবে করবো?","পণ্য বেছে কার্টে যোগ করুন অথবা 'এখনই কিনুন' চাপুন। নাম, মোবাইল নম্বর ও ঠিকানা দিয়ে অর্ডার করুন। ক্যাশ অন ডেলিভারিতে পণ্য হাতে পেয়ে টাকা দিন।"],
   ["ডেলিভারি চার্জ কত?","ডেলিভারি চার্জ "+money(deliveryZoneCharge("ঢাকা"))+" / "+money(deliveryZoneCharge(""))+(Number(S.settings.free_delivery_over)>0?"। "+money(S.settings.free_delivery_over)+" বা তার বেশি অর্ডারে ডেলিভারি সম্পূর্ণ ফ্রি!":"।")],
   ["bKash / Nagad-এ টাকা পাঠালে কী হবে?","চেকআউটে দেখানো নম্বরে Send Money করে Sender নম্বর ও Transaction ID দিন। Admin যাচাই করে অর্ডার কনফার্ম করবে।"],
   ["অর্ডার কোথায় দেখবো?","অ্যাকাউন্ট → আমার অর্ডার-এ সব অর্ডারের অবস্থা (Pending/Confirmed/Shipped/Delivered) দেখতে পাবেন। Pending অর্ডার বাতিলও করা যায়।"],
   ["ভাউচার কীভাবে ব্যবহার করবো?","হোম থেকে ভাউচার সংগ্রহ করুন, কার্টে কোড বসিয়ে 'প্রয়োগ' চাপুন — ছাড় মোট থেকে কমে যাবে।"]]
  :[
   ["How do I order?","Add to cart or tap Buy Now, enter name, mobile and address. With Cash on Delivery, pay when you receive the product."],
   ["Delivery charge?","Delivery is "+money(deliveryZoneCharge("ঢাকা"))+" / "+money(deliveryZoneCharge(""))+(Number(S.settings.free_delivery_over)>0?". Free on orders of "+money(S.settings.free_delivery_over)+" or more!":".")],
   ["Paid via bKash/Nagad?","Send Money to the number shown at checkout, enter sender number and Transaction ID. Admin verifies and confirms."],
   ["Where are my orders?","Account → My Orders shows status. Pending orders can be cancelled."],
   ["How do vouchers work?","Collect from Home, apply the code in Cart — discount comes off the total."]];
  var h=header(false)+'<div class="wrap"><div class="sec"><div><div class="eyebrow">'+(lang==="bn"?"সাহায্য":"Help")+'</div><h3>'+(lang==="bn"?"সাপোর্ট ও সাহায্য":"Support & Help")+"</h3></div></div>";
  if(notice)h+='<div class="card" style="background:#F4EFE0;display:flex;gap:12px;align-items:flex-start"><span class="icn" style="color:var(--acc)">'+svgIc(IC.spark)+'</span><div>'+esc(notice)+"</div></div>";
  h+='<div class="card"><div style="display:flex;gap:12px;align-items:center"><span class="icn" style="color:var(--acc)">'+svgIc(IC.store)+'</span><b class="serif" style="font-size:18px">'+esc(S.settings.shop_name||"Kena Kata Shop")+'</b></div><div class="mut" style="margin-top:10px;line-height:1.8">'+
   (S.settings.bkash_number?"bKash: "+esc(S.settings.bkash_number)+"<br>":"")+
   (S.settings.nagad_number?"Nagad: "+esc(S.settings.nagad_number)+"<br>":"")+
   (lang==="bn"?"অর্ডার সংক্রান্ত যেকোনো সমস্যায় অর্ডার নম্বরসহ Admin-এর সাথে যোগাযোগ করুন।":"For order help, contact Admin with your order number.")+"</div></div>";
  h+=faqs.map(function(f,i){return '<div class="faq"><button data-faq="'+i+'">'+esc(f[0])+svgIc(IC.chevD)+'</button><div class="fa">'+esc(f[1])+"</div></div>"}).join("");
  h+='<button class="btn" id="msgOrders">'+svgIc(IC.box)+t("myOrders")+'</button><button class="btn btn3" id="msgShop">'+svgIc(IC.bag)+(lang==="bn"?"কেনাকাটা করুন":"Shop now")+"</button></div>"+nav();
  $("app").innerHTML=h;
  each("[data-faq]",function(el){el.onclick=function(){el.parentElement.classList.toggle("open")}});
  $("msgOrders").onclick=function(){go("orders")};
  $("msgShop").onclick=function(){go("home")};
}
function renderCats(){
  $("app").innerHTML=header()+'<div class="wrap"><div class="sec"><div><div class="eyebrow">'+(lang==="bn"?"বিভাগ":"Browse")+'</div><h3>'+t("cats")+'</h3></div></div><div class="cats catsGrid">'+
   S.cats.map(catTile).join("")+"</div></div>"+nav();
  each("[data-cat]",function(el){el.onclick=function(){S.catId=el.getAttribute("data-cat");S.query="";S.maxPrice=0;S.view={kind:"list"};render()}});
}
function filteredProducts(){
  var list=S.products.slice();
  if(S.catId)list=list.filter(function(p){return p.category_id===S.catId});
  if(S.maxPrice)list=list.filter(function(p){return Number(p.price)<=S.maxPrice});
  if(S.query){var q=S.query.toLowerCase();list=list.filter(function(p){return (p.name+" "+(p.description||"")).toLowerCase().indexOf(q)>-1})}
  if(S.sort==="low")list.sort(function(a,b){return a.price-b.price});
  else if(S.sort==="high")list.sort(function(a,b){return b.price-a.price});
  else if(S.sort==="sold")list.sort(function(a,b){return (b.sold_count||0)-(a.sold_count||0)});
  else list.sort(function(a,b){return new Date(b.created_at)-new Date(a.created_at)});
  return list;
}
function renderList(){
  var list=filteredProducts();
  var cat=S.cats.filter(function(c){return c.id===S.catId})[0];
  var title=S.query?('"'+esc(S.query)+'"'):(cat?esc(lang==="bn"?(cat.name_bn||cat.name_en):(cat.name_en||cat.name_bn)):t("allProd"));
  var h=header()+'<div class="wrap"><div class="sec"><h3>'+title+'</h3></div><div class="chips">'+
   [["new",t("sortNew")],["low",t("sortLow")],["high",t("sortHigh")],["sold",t("sortSold")]].map(function(s){
     return '<button class="chip '+(S.sort===s[0]?"on":"")+'" data-sort="'+s[0]+'">'+s[1]+"</button>"}).join("")+"</div>";
  h+=list.length?'<div class="grid" style="margin-top:10px">'+list.map(prodCard).join("")+"</div>":'<div class="empty"><div class="ei">'+svgIc(IC.search)+'</div><b>'+t("noProd")+"</b></div>";
  h+="</div>"+nav();$("app").innerHTML=h;
  each("[data-sort]",function(el){el.onclick=function(){S.sort=el.getAttribute("data-sort");render()}});
}
function openProduct(id){S.view={kind:"detail",id:id};S.detailQty=1;S.detailVar="";S.detailImg=0;window.scrollTo(0,0);render();loadReviews(id)}
function curProduct(){return S.products.filter(function(p){return p.id===S.view.id})[0]}
function renderDetail(){
  var p=curProduct();if(!p){go("home");return}
  var imgs=p.images||[];var off=offPct(p);
  var vars=[];try{vars=typeof p.variants==="string"?JSON.parse(p.variants):(p.variants||[])}catch(e){}
  if(vars.length&&!S.detailVar)S.detailVar=vars[0];
  var inWish=S.wish.indexOf(p.id)>-1;
  var h=header(false)+'<div style="padding-bottom:110px">';
  h+='<div class="detailHero">'+(imgs.length?'<img class="detailImg" src="'+esc(imgUrl(imgs[S.detailImg]||imgs[0]))+'">':'<div class="noimg">'+svgIc(IC.bag)+"</div>")+"</div>";
  if(imgs.length>1)h+='<div class="dots2">'+imgs.map(function(im,i){return '<img src="'+esc(imgUrl(im))+'" data-img="'+i+'" class="'+(i===S.detailImg?"on":"")+'">'}).join("")+"</div>";
  h+='<div style="padding:20px 20px 0">';
  if(catName(p))h+='<div class="eyebrow">'+esc(catName(p))+"</div>";
  h+='<div class="serif" style="font-size:25px;line-height:1.25;margin-top:6px">'+esc(p.name)+"</div>";
  if((Number(p.rating)||0)||(Number(p.sold_count)||0))h+='<div class="meta" style="margin-top:9px;display:flex;align-items:center;gap:7px">'+((Number(p.rating)||0)?stars(p.rating)+"<span>"+(Number(p.rating)||0).toFixed(1)+"</span>":"")+((Number(p.sold_count)||0)?"<span>"+(p.sold_count||0)+" "+t("sold")+"</span>":"")+"</div>";
  h+='<div style="display:flex;align-items:baseline;gap:10px;margin-top:14px;flex-wrap:wrap"><span class="dPrice">'+money(p.price)+"</span>"+(off?'<span class="old" style="font-size:15px">'+money(p.compare_price)+'</span><span class="off">-'+off+"%</span>":"")+"</div>";
  if(vars.length)h+='<label>'+(lang==="bn"?"কালার / সাইজ":"Color / Size")+'</label><div>'+vars.map(function(v){return '<button class="varBtn '+(S.detailVar===v?"on":"")+'" data-var="'+esc(v)+'">'+esc(v)+"</button>"}).join("")+"</div>";
  h+='<div class="rowB" style="margin-top:18px"><span style="font-weight:700">'+t("qty")+'</span><div class="qty"><button type="button" id="qMinus">−</button><b class="qtyNum" id="qVal">'+S.detailQty+'</b><button type="button" id="qPlus">+</button></div></div>';
  h+='<div style="margin-top:18px">';
  h+='<div class="infoRow">'+ic("box")+'<span>'+(p.stock>0?'<b style="color:var(--sage)">'+t("inStock")+"</b> ("+p.stock+")":'<b style="color:var(--red)">'+t("outStock")+"</b>")+"</span></div>";
  if(p.seller_name)h+='<div class="infoRow">'+ic("store")+'<span>'+t("seller")+": <b>"+esc(p.seller_name)+"</b></span></div>";
  h+='<div class="infoRow">'+ic("truck")+'<span>'+deliveryLabel()+' / '+(lang==="bn"?"ঢাকার বাইরে":"Outside Dhaka")+": <b>"+(deliveryChargeFor(p)===0?t("freeDel"):money(deliveryZoneCharge("ঢাকা"))+" / "+money(deliveryZoneCharge("")))+"</b></span></div>";
  h+='<div class="infoRow">'+ic("shield")+'<span>'+(lang==="bn"?"নিরাপদ পেমেন্ট · ক্যাশ অন ডেলিভারি":"Safe payment · Cash on Delivery")+"</span></div>";
  h+="</div>";
  if(off||S.collected.length)h+='<div class="vStrip">'+ic("ticket")+'<span>'+(S.collected.length?(lang==="bn"?"আপনার ভাউচার: ":"Your voucher: ")+"<b>"+esc(S.collected[0])+"</b>":(lang==="bn"?"ভাউচার সংগ্রহ করে আরো ছাড় নিন":"Collect a voucher for extra discount"))+'</span><button class="btn btnSm btn2" id="dVoucher" style="margin-left:auto">'+(lang==="bn"?"ভাউচার":"Vouchers")+"</button></div>";
  h+="</div>";
  h+='<div class="trustRow"><span>'+svgIc(IC.shield)+(lang==="bn"?"নিরাপদ পেমেন্ট":"Safe Payment")+'</span><span>'+svgIc(IC.truck)+(lang==="bn"?"দ্রুত ডেলিভারি":"Fast Delivery")+'</span><span>'+svgIc(IC.ret)+(lang==="bn"?"সহজ রিটার্ন":"Easy Return")+"</span></div>";
  if(p.description)h+='<div class="card" style="margin:14px 18px 0"><div class="eyebrow">'+(lang==="bn"?"বিবরণ":"Details")+'</div><div style="line-height:1.7;white-space:pre-wrap;margin-top:9px;color:var(--ink2)">'+esc(p.description)+"</div></div>";
  h+='<div class="card" style="margin:14px 18px 0"><div class="eyebrow">'+(lang==="bn"?"ক্রেতাদের মতামত":"Customer Voice")+'</div><h3 style="margin:4px 0 6px;font-size:21px">'+t("reviews")+'</h3><div id="revList"><p class="mut">…</p></div><div id="revForm"></div></div>';
  h+="</div>";
  h+='<div class="actionBar"><button class="wishBtn '+(inWish?"on":"")+'" id="wishToggle" aria-label="wishlist">'+svgIc(IC.heart)+'</button><button class="btn btn2" id="addCartBtn" '+(p.stock<=0?"disabled":"")+">"+svgIc(IC.cart)+t("addCart")+'</button><button class="btn btnAcc" id="buyBtn" '+(p.stock<=0?"disabled":"")+">"+t("buyNow")+"</button></div>";
  $("app").innerHTML=h;
  each("[data-img]",function(el){el.onclick=function(){S.detailImg=Number(el.getAttribute("data-img"));render()}});
  each("[data-var]",function(el){el.onclick=function(){S.detailVar=el.getAttribute("data-var");render()}});
  function setDetailQty(d,btn){if(!qtyTap(btn))return;var n=Math.min(Math.max(1,p.stock),Math.max(1,S.detailQty+d));if(n===S.detailQty)return;S.detailQty=n;var v=$("qVal");if(v){v.textContent=n;qtyPop(v)}}
  $("qMinus").onclick=function(){setDetailQty(-1,this)};
  $("qPlus").onclick=function(){setDetailQty(1,this)};
  $("addCartBtn").onclick=function(){addToCart(p,S.detailQty,S.detailVar);flyToCart(this);toast(t("addedCart"))};
  $("buyBtn").onclick=function(){addToCart(p,S.detailQty,S.detailVar);go("checkout")};
  $("wishToggle").onclick=function(){toggleWish(p.id)};
  var dv=$("dVoucher");if(dv)dv.onclick=openVouchers;
}
function deliveryChargeFor(p){var free=Number(S.settings.free_delivery_over||0);if(free>0&&p.price>=free)return 0;return deliveryZoneCharge(currentDistrict())}
function addToCart(p,qty,variant){
  var key=p.id+"|"+(variant||"");
  var found=S.cart.filter(function(c){return c.key===key})[0];
  if(found)found.qty=Math.min(found.qty+qty,Math.max(1,p.stock));
  else S.cart.push({key:key,product_id:p.id,name:p.name,price:Number(p.price),image:(p.images||[])[0]||"",qty:qty,variant:variant||"",stock:p.stock});
  saveCart();
}
function toggleWish(pid){
  if(!S.me){toast(t("loginFirst"));go("auth");return}
  if(S.wish.indexOf(pid)>-1){SB.remove("wishlist","user_id=eq."+S.me.id+"&product_id=eq."+pid).then(function(){S.wish=S.wish.filter(function(x){return x!==pid});render()}).catch(function(e){toast(e.message)})}
  else SB.insert("wishlist",{user_id:S.me.id,product_id:pid}).then(function(){S.wish.push(pid);toast(t("wish"));render()}).catch(function(e){toast(e.message)});
}
function loadWish(){
  if(!S.me){S.wish=[];if(S.view.kind==="wish")render();return}
  SB.select("wishlist","select=product_id&user_id=eq."+S.me.id).then(function(rows){
    S.wish=(rows||[]).map(function(r){return r.product_id});if(S.view.kind==="wish"||S.view.kind==="home")render();
  }).catch(function(){});
}
function renderWish(){
  var list=S.products.filter(function(p){return S.wish.indexOf(p.id)>-1});
  $("app").innerHTML=header()+'<div class="wrap"><div class="sec"><div><div class="eyebrow">'+(lang==="bn"?"পছন্দের তালিকা":"Saved")+'</div><h3>'+t("wish")+"</h3></div></div>"+
   (list.length?'<div class="grid">'+list.map(prodCard).join("")+"</div>":'<div class="empty"><div class="ei">'+svgIc(IC.heart)+'</div><b>'+t("emptyWish")+"</b></div>")+"</div>"+nav();
}
function loadReviews(pid){
  SB.select("reviews","select=*&product_id=eq."+pid+"&order=created_at.desc&limit=50").then(function(rows){
    var el=$("revList");if(!el)return;
    el.innerHTML=rows&&rows.length?rows.map(function(r){
      return '<div class="rev"><b>'+esc(r.user_name||"Customer")+"</b> "+stars(r.rating)+'<div class="mut">'+new Date(r.created_at).toLocaleDateString()+'</div><div style="margin-top:4px;line-height:1.55">'+esc(r.body||"")+"</div></div>"}).join("")
      :'<p class="mut">'+(lang==="bn"?"এখনো রিভিউ নেই":"No reviews yet")+"</p>";
    renderReviewForm(pid);
  }).catch(function(){var el=$("revList");if(el)el.innerHTML='<p class="mut">—</p>'});
}
function renderReviewForm(pid){
  var el=$("revForm");if(!el||!S.me)return;
  var delivered=S.orders.some(function(o){return o.status==="delivered"&&(o.items||[]).some(function(i){return i.product_id===pid})});
  if(!delivered){el.innerHTML='<p class="mut">'+(lang==="bn"?"পণ্য হাতে পাওয়ার পর রিভিউ দিতে পারবেন":"Review after delivery")+"</p>";return}
  el.innerHTML='<label>'+t("writeReview")+'</label><select id="revRating"><option value="5">5 / 5</option><option value="4">4 / 5</option><option value="3">3 / 5</option><option value="2">2 / 5</option><option value="1">1 / 5</option></select><textarea id="revBody" rows="3" style="margin-top:8px"></textarea><button class="btn btnSm" id="revSend" style="margin-top:10px">'+t("writeReview")+"</button>";
  $("revSend").onclick=function(){
    var order=S.orders.filter(function(o){return o.status==="delivered"&&(o.items||[]).some(function(i){return i.product_id===pid})})[0];
    SB.insert("reviews",{product_id:pid,user_id:S.me.id,order_id:order?order.id:null,user_name:(S.profile&&S.profile.name)||"Customer",rating:Number($("revRating").value),body:$("revBody").value.trim()})
    .then(function(){toast(t("reviews"));loadReviews(pid);loadData()}).catch(function(e){toast(e.message)});
  };
}
function renderCart(){
  var h=header(false)+'<div class="wrap"><div class="sec"><div><div class="eyebrow">'+(lang==="bn"?"আপনার ঝুড়ি":"Your Basket")+'</div><h3>'+t("cart")+" ("+cartCount()+")</h3></div></div>";
  if(!S.cart.length)h+='<div class="empty"><div class="ei">'+svgIc(IC.cart)+'</div><b>'+t("emptyCart")+'</b><button class="btn" id="shopNow">'+(lang==="bn"?"কেনাকাটা করুন":"Shop now")+"</button></div>";
  else{
    h+=S.cart.map(function(c,i){
      return '<div class="cartItem">'+(c.image?'<img src="'+esc(imgUrl(c.image))+'">':'<div class="noimg">'+svgIc(IC.bag)+'</div>')+
      '<div style="flex:1"><div style="font-weight:600;line-height:1.4">'+esc(c.name)+"</div>"+(c.variant?'<div class="mut">'+esc(c.variant)+"</div>":"")+
      '<div style="font-weight:800;font-size:16px;margin-top:5px" data-lineprice="'+i+'">'+money(c.price*c.qty)+'</div><div class="rowB" style="margin-top:10px"><div class="qty"><button type="button" data-dec="'+i+'">−</button><b class="qtyNum" data-qtyval="'+i+'">'+c.qty+'</b><button type="button" data-inc="'+i+'">+</button></div><button class="iconBtn danger" data-del="'+i+'" aria-label="remove">'+svgIc(IC.trash)+'</button></div></div></div>'}).join("");
    h+='<div class="card">'+(S.collected.length?'<div class="mut" style="margin-bottom:10px;display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="icn" style="color:var(--gold)">'+svgIc(IC.ticket)+'</span>'+(lang==="bn"?"আপনার সংগৃহীত ভাউচার:":"Your collected vouchers:")+" "+S.collected.map(function(c){return '<button class="chip" data-vchip="'+esc(c)+'">'+esc(c)+"</button>"}).join(" ")+"</div>":"")+'<div class="rowB"><input id="vCode" placeholder="'+t("voucher")+'" value="'+esc(S.voucher?S.voucher.code:(S.collected[0]||""))+'" style="flex:1;text-transform:uppercase"><button class="btn btnSm" id="vApply">'+t("apply")+"</button></div>"+
     '<div class="totalRow"><span>'+t("subtotal")+'</span><span id="cartSub">'+money(cartSubtotal())+'</span></div>'+
     '<div class="totalRow"><span>'+deliveryLabel()+'</span><span id="cartDel">'+(deliveryCharge()===0?t("freeDel"):money(deliveryCharge()))+'</span></div>'+
     '<div class="totalRow" id="cartDiscRow" style="color:var(--gr);display:'+(voucherDiscount()?"flex":"none")+'"><span id="cartDiscLbl">'+t("discount")+(S.voucher?" ("+esc(S.voucher.code)+")":"")+'</span><span id="cartDisc">-'+money(voucherDiscount())+'</span></div>'+
     '<div class="totalRow big"><span>'+t("total")+'</span><span id="cartTot">'+money(cartTotal())+'</span></div>'+
     '<button class="btn btnAcc" id="toCheckout">'+t("checkout")+svgIc(IC.arrow)+"</button></div>";
  }
  h+="</div>"+nav();$("app").innerHTML=h;
  function cartQty(i,d,btn){if(!qtyTap(btn))return;var c=S.cart[i];if(!c)return;var n=Math.min(Math.max(1,c.stock||99),Math.max(1,c.qty+d));if(n===c.qty)return;c.qty=n;saveCart();
    var v=document.querySelector('[data-qtyval="'+i+'"]');if(v){v.textContent=n;qtyPop(v)}
    var lp=document.querySelector('[data-lineprice="'+i+'"]');if(lp)lp.textContent=money(c.price*c.qty);
    var sub=$("cartSub");if(sub)sub.textContent=money(cartSubtotal());
    var del=$("cartDel");if(del)del.textContent=deliveryCharge()===0?t("freeDel"):money(deliveryCharge());
    var dr=$("cartDiscRow");if(dr){dr.style.display=voucherDiscount()?"flex":"none";var dl=$("cartDiscLbl");if(dl)dl.textContent=t("discount")+(S.voucher?" ("+S.voucher.code+")":"");var dv=$("cartDisc");if(dv)dv.textContent="-"+money(voucherDiscount())}
    var tot=$("cartTot");if(tot)tot.textContent=money(cartTotal());
    var hd=document.querySelector(".sec h3");if(hd)hd.textContent=t("cart")+" ("+cartCount()+")";
    var bd=document.querySelector('.nav [data-nav="cart"] .badge');if(bd)bd.textContent=cartCount();}
  each("[data-inc]",function(el){el.onclick=function(){cartQty(Number(el.getAttribute("data-inc")),1,el)}});
  each("[data-dec]",function(el){el.onclick=function(){cartQty(Number(el.getAttribute("data-dec")),-1,el)}});
  each("[data-del]",function(el){el.onclick=function(){S.cart.splice(Number(el.getAttribute("data-del")),1);saveCart();render()}});
  var sn=$("shopNow");if(sn)sn.onclick=function(){go("home")};
  var tc=$("toCheckout");if(tc)tc.onclick=function(){if(!S.me){toast(t("loginFirst"));go("auth");return}go("checkout")};
  var va=$("vApply");if(va)va.onclick=applyVoucher;
  each("[data-vchip]",function(el){el.onclick=function(){$("vCode").value=el.getAttribute("data-vchip");applyVoucher()}});
}
function applyVoucher(){
  var code=$("vCode").value.trim().toUpperCase();if(!code)return;
  SB.select("vouchers","select=*&code=eq."+encodeURIComponent(code)+"&is_active=eq.true").then(function(rows){
    var v=rows&&rows[0];
    if(!v){toast(lang==="bn"?"ভাউচার ঠিক নেই":"Invalid voucher");return}
    if(v.expires_at&&new Date(v.expires_at)<new Date()){toast(lang==="bn"?"ভাউচারের মেয়াদ শেষ":"Voucher expired");return}
    if(v.usage_limit&&v.used_count>=v.usage_limit){toast(lang==="bn"?"ভাউচার শেষ":"Voucher used up");return}
    S.voucher=v;toast("−"+money(voucherDiscount()));render();
  }).catch(function(e){toast(e.message)});
}
function renderCheckout(){
  if(!S.cart.length){go("cart");return}
  var pf=S.profile||{};S.coDistrict=pf.district||S.coDistrict||"";
  var payNum=S.payMethod==="bkash"?(S.settings.bkash_number||""):S.payMethod==="nagad"?(S.settings.nagad_number||""):"";
  var h=header(false)+'<div class="wrap"><div class="sec"><div><div class="eyebrow">'+(lang==="bn"?"শেষ ধাপ":"Final Step")+'</div><h3>'+t("checkout")+"</h3></div></div>";
  h+='<div class="card"><label>'+t("name")+'</label><input id="coName" value="'+esc(pf.name||"")+'">';
  h+='<label>'+t("phone")+'</label><input id="coPhone" inputmode="tel" value="'+esc(pf.phone||"")+'" placeholder="01XXXXXXXXX">';
  h+='<label>'+t("district")+'</label>'+districtSelect("coDistrict",S.coDistrict);
  h+='<label>'+t("address")+'</label><textarea id="coAddress" rows="3">'+esc(pf.address||"")+"</textarea>";
  h+='<label>'+(lang==="bn"?"পেমেন্ট মাধ্যম":"Payment method")+'</label><div class="payOpt">'+
   [["cod","pay-cod.jpg",t("cod"),(lang==="bn"?"অতিরিক্ত ":"Extra ")+money(codChargeSetting())+(lang==="bn"?" চার্জ":" charge")],["bkash","pay-bkash.jpg","bKash",lang==="bn"?"কোনো অতিরিক্ত চার্জ নেই":"No extra charge"],["nagad","pay-nagad.jpg","Nagad",lang==="bn"?"কোনো অতিরিক্ত চার্জ নেই":"No extra charge"]].map(function(m){
     return '<button data-pay="'+m[0]+'" class="'+(S.payMethod===m[0]?"on":"")+'"><span class="payCheck">'+svgIc(IC.check)+'</span><img src="'+m[1]+'" alt=""><span class="payName">'+m[2]+'</span><span class="paySub">'+m[3]+"</span></button>"}).join("")+"</div>";
  h+='<div id="payExtra" style="display:'+(S.payMethod==="cod"?"none":"block")+'">';
    h+='<div class="payBox"><div class="mut" id="payInfoLbl">'+t("payInfo")+' ('+(S.payMethod==="bkash"?"bKash":"Nagad")+' Send Money)</div><div class="num" id="payNumVal">'+esc(payNum||"—")+'</div><button class="btn btnSm btn2" id="copyNum" type="button">'+svgIc(IC.copy)+(lang==="bn"?"নম্বর কপি করুন":"Copy number")+"</button></div>";
    h+='<label>'+t("senderNo")+'</label><input id="coSender" inputmode="tel">';
    h+='<label>'+t("trx")+'</label><input id="coTrx">';
    h+='<label>'+t("screenshot")+" ("+t("optional")+')</label><input type="file" id="coShot" accept="image/*">';
  h+="</div></div>";
  h+='<div class="card">'+S.cart.map(function(c){return '<div class="totalRow"><span>'+esc(c.name)+(c.variant?" ("+esc(c.variant)+")":"")+" × "+c.qty+"</span><span>"+money(c.price*c.qty)+"</span></div>"}).join("")+
   '<div class="totalRow"><span id="coDelLbl">'+deliveryLabel()+'</span><span id="coDelVal">'+(deliveryCharge()===0?t("freeDel"):money(deliveryCharge()))+'</span></div>'+
   (voucherDiscount()?'<div class="totalRow" style="color:var(--gr)"><span>'+t("discount")+'</span><span>-'+money(voucherDiscount())+'</span></div>':"")+
   '<div class="totalRow" id="coCodRow" style="display:'+(codCharge()?"flex":"none")+'"><span>'+(lang==="bn"?"ক্যাশ অন ডেলিভারি চার্জ":"COD charge")+'</span><span id="coCodVal">'+money(codCharge())+'</span></div>'+
   '<div class="totalRow big"><span>'+t("total")+'</span><span id="coTot">'+money(checkoutTotal())+'</span></div>'+
   '<button class="btn" id="placeBtn">'+t("placeOrder")+" · "+money(checkoutTotal())+"</button></div></div>"+nav();
  $("app").innerHTML=h;
  function updateCheckoutTotals(){var cr=$("coCodRow");if(cr){cr.style.display=codCharge()?"flex":"none";var cv=$("coCodVal");if(cv)cv.textContent=money(codCharge())}
    var dl=$("coDelLbl");if(dl)dl.textContent=deliveryLabel();
    var dv=$("coDelVal");if(dv)dv.textContent=deliveryCharge()===0?t("freeDel"):money(deliveryCharge());
    var ct=$("coTot");if(ct)ct.textContent=money(checkoutTotal());
    var pb=$("placeBtn");if(pb&&!pb.disabled)pb.textContent=t("placeOrder")+" · "+money(checkoutTotal());}
  var coD=$("coDistrict");if(coD)coD.onchange=function(){S.coDistrict=coD.value;updateCheckoutTotals()};
  each("[data-pay]",function(el){el.onclick=function(){S.payMethod=el.getAttribute("data-pay");
    each("[data-pay]",function(b){b.classList.toggle("on",b.getAttribute("data-pay")===S.payMethod)});
    var ex=$("payExtra");if(ex)ex.style.display=S.payMethod==="cod"?"none":"block";
    var num=S.payMethod==="bkash"?(S.settings.bkash_number||""):S.payMethod==="nagad"?(S.settings.nagad_number||""):"";
    var nv=$("payNumVal");if(nv)nv.textContent=num||"-";
    var il=$("payInfoLbl");if(il)il.textContent=t("payInfo")+" ("+(S.payMethod==="bkash"?"bKash":"Nagad")+" Send Money)";
    updateCheckoutTotals();}});
  var cn=$("copyNum");if(cn)cn.onclick=function(){var num=S.payMethod==="bkash"?(S.settings.bkash_number||""):(S.settings.nagad_number||"");if(navigator.clipboard)navigator.clipboard.writeText(num);toast(num)};
  $("placeBtn").onclick=placeOrder;
}
function placeOrder(){
  var name=$("coName").value.trim(),phone=$("coPhone").value.trim(),district=$("coDistrict").value.trim(),address=$("coAddress").value.trim();
  if(!name||!/^01[3-9]\d{8}$/.test(phone)||!district||!address){toast(lang==="bn"?"নাম, সঠিক মোবাইল নম্বর ও ঠিকানা দিন":"Enter name, valid mobile and address");return}
  var sender="",trx="";
  if(S.payMethod!=="cod"){sender=$("coSender").value.trim();trx=$("coTrx").value.trim();
    if(!sender||!trx){toast(lang==="bn"?"Sender নম্বর ও Transaction ID দিন":"Enter sender number and TrxID");return}}
  var btn=$("placeBtn");btn.disabled=true;btn.textContent="…";
  var shotFile=S.payMethod!=="cod"&&$("coShot").files[0];
  var shotP=shotFile?compressImage(shotFile,900).then(function(f){
      return SB.upload("payment-screenshots",S.me.id+"/"+Date.now()+".jpg",f)}):Promise.resolve("");
  shotP.then(function(shotPath){
    return SB.rpc("place_order",{p_items:S.cart.map(function(c){return{product_id:c.product_id,qty:c.qty,variant:c.variant}}),
      p_customer_name:name,p_phone:phone,p_address:address,p_district:district,
      p_payment_method:S.payMethod,p_sender_number:sender,p_trx_id:trx,p_screenshot_path:shotPath||"",
      p_voucher_code:S.voucher?S.voucher.code:""});
  }).then(function(){
    S.cart=[];S.voucher=null;saveCart();toast(t("orderDone"));loadData();go("orders");
  }).catch(function(e){btn.disabled=false;btn.textContent=t("placeOrder");toast(e.message)});
}
function compressImage(file,maxDim){
  return new Promise(function(resolve){
    var img=new Image();var url=URL.createObjectURL(file);
    img.onload=function(){var scale=Math.min(1,maxDim/Math.max(img.width,img.height));
      var cv=document.createElement("canvas");cv.width=Math.round(img.width*scale);cv.height=Math.round(img.height*scale);
      cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
      cv.toBlob(function(b){resolve(new File([b],"img.jpg",{type:"image/jpeg"}))},"image/jpeg",0.82)};
    img.onerror=function(){resolve(file)};img.src=url;
  });
}
function statusLabel(s){
  var m={pending:[IC.clock,lang==="bn"?"অপেক্ষমাণ":"Pending",""],confirmed:[IC.check,lang==="bn"?"কনফার্ম হয়েছে":"Confirmed","green"],shipped:[IC.truck,lang==="bn"?"পাঠানো হয়েছে":"Shipped",""],delivered:[IC.box,lang==="bn"?"ডেলিভারি হয়েছে":"Delivered","green"],cancelled:[IC.x,lang==="bn"?"বাতিল":"Cancelled","red"]};
  var x=m[s]||[IC.clock,s,"grey"];return '<span class="st '+x[2]+'">'+svgIc(x[0])+x[1]+"</span>";
}
function loadOrders(){
  if(!S.me){S.orders=[];if(S.view.kind==="orders")render();return}
  SB.select("orders","select=*&user_id=eq."+S.me.id+"&order=created_at.desc&limit=50").then(function(orders){
    orders=orders||[];
    if(!orders.length){S.orders=[];if(S.view.kind==="orders")render();return}
    SB.select("order_items","select=*&order_id=in.("+orders.map(function(o){return o.id}).join(",")+")").then(function(items){
      orders.forEach(function(o){o.items=(items||[]).filter(function(i){return i.order_id===o.id})});
      S.orders=orders;if(S.view.kind==="orders")render();
    });
  }).catch(function(e){toast(e.message)});
}
function renderOrders(){
  var h=header(false)+'<div class="wrap"><div class="sec"><div><div class="eyebrow">'+(lang==="bn"?"অর্ডার ইতিহাস":"History")+'</div><h3>'+t("myOrders")+"</h3></div></div>";
  if(!S.me)h+='<div class="empty"><div class="ei">'+svgIc(IC.lock)+'</div><b>'+t("loginFirst")+'</b><button class="btn" id="goLogin">'+t("login")+"</button></div>";
  else if(!S.orders.length)h+='<div class="empty"><div class="ei">'+svgIc(IC.box)+'</div><b>'+(lang==="bn"?"এখনো অর্ডার নেই":"No orders yet")+"</b></div>";
  else h+=S.orders.map(function(o){
    return '<div class="card"><div class="rowB"><b>#'+esc(String(o.id).slice(0,8).toUpperCase())+"</b>"+statusLabel(o.status)+"</div>"+
    '<div class="mut" style="margin:5px 0">'+new Date(o.created_at).toLocaleString()+" · "+'<img class="payThumb" src="pay-'+esc(o.payment_method)+'.jpg" alt="">'+esc(o.payment_method.toUpperCase())+(o.payment_status==="verified"?" · "+(lang==="bn"?"পেমেন্ট যাচাই হয়েছে":"Payment verified"):"")+"</div>"+
    (o.items||[]).map(function(i){return '<div class="totalRow"><span>'+esc(i.name)+(i.variant?" ("+esc(i.variant)+")":"")+" × "+i.qty+"</span><span>"+money(i.price*i.qty)+"</span></div>"}).join("")+
    (Number(o.delivery_charge)?'<div class="totalRow"><span>'+deliveryLabel(o.district)+'</span><span>'+money(o.delivery_charge)+'</span></div>':"")+
    (codChargeOf(o)?'<div class="totalRow"><span>'+(lang==="bn"?"ক্যাশ অন ডেলিভারি চার্জ":"COD charge")+'</span><span>'+money(codChargeOf(o))+'</span></div>':"")+
    (Number(o.discount)?'<div class="totalRow" style="color:var(--gr)"><span>'+t("discount")+'</span><span>-'+money(o.discount)+'</span></div>':"")+
    '<div class="totalRow big"><span>'+t("total")+'</span><span>'+money(o.total)+'</span></div>'+
    (o.status==="pending"?'<button class="btn btn3" data-cancel="'+o.id+'" style="color:var(--red)">'+t("cancelOrder")+"</button>":"")+"</div>"}).join("");
  h+="</div>"+nav();$("app").innerHTML=h;
  var gl=$("goLogin");if(gl)gl.onclick=function(){go("auth")};
  each("[data-cancel]",function(el){el.onclick=function(){
    if(!confirm(t("cancelOrder")+"?"))return;
    SB.update("orders","id=eq."+el.getAttribute("data-cancel"),{status:"cancelled"}).then(function(){toast(t("cancelOrder"));loadOrders()}).catch(function(e){toast(e.message)});
  }});
}
var DISTRICTS="বাগেরহাট,বান্দরবান,বরগুনা,বরিশাল,ভোলা,বগুড়া,ব্রাহ্মণবাড়িয়া,চাঁদপুর,চাঁপাইনবাবগঞ্জ,চট্টগ্রাম,চুয়াডাঙ্গা,কক্সবাজার,কুমিল্লা,ঢাকা,দিনাজপুর,ফরিদপুর,ফেনী,গাইবান্ধা,গাজীপুর,গোপালগঞ্জ,হবিগঞ্জ,জামালপুর,যশোর,ঝালকাঠি,ঝিনাইদহ,জয়পুরহাট,খাগড়াছড়ি,খুলনা,কিশোরগঞ্জ,কুড়িগ্রাম,কুষ্টিয়া,লক্ষ্মীপুর,লালমনিরহাট,মাদারীপুর,মাগুরা,মানিকগঞ্জ,মেহেরপুর,মৌলভীবাজার,মুন্সীগঞ্জ,ময়মনসিংহ,নওগাঁ,নড়াইল,নারায়ণগঞ্জ,নরসিংদী,নাটোর,নেত্রকোণা,নীলফামারী,নোয়াখালী,পাবনা,পঞ্চগড়,পটুয়াখালী,পিরোজপুর,রাজবাড়ী,রাজশাহী,রাঙ্গামাটি,রংপুর,সাতক্ষীরা,শরীয়তপুর,শেরপুর,সিরাজগঞ্জ,সুনামগঞ্জ,সিলেট,টাঙ্গাইল,ঠাকুরগাঁও".split(",");
function districtSelect(id,val){
  return '<select id="'+id+'"><option value="">'+(lang==="bn"?"জেলা বেছে নিন":"Select district")+"</option>"+
   DISTRICTS.map(function(d){return '<option value="'+esc(d)+'" '+(d===val?"selected":"")+">"+esc(d)+"</option>"}).join("")+"</select>";
}
function passField(id,label){
  return '<label>'+label+'</label><div style="position:relative"><input id="'+id+'" type="password" style="padding-right:52px">'+
   '<button type="button" data-eye="'+id+'" aria-label="show password" style="position:absolute;right:6px;top:50%;transform:translateY(-50%);width:40px;height:40px;display:flex;align-items:center;justify-content:center;color:var(--mut)">'+svgIc(IC.eye)+"</button></div>";
}
function bindEyes(){
  each("[data-eye]",function(el){el.onclick=function(){
    var inp=$(el.getAttribute("data-eye"));if(!inp)return;
    var show=inp.type==="password";inp.type=show?"text":"password";
    el.innerHTML=svgIc(show?IC.eyeOff:IC.eye);
  }});
}
function renderAccount(){
  var h=header(false)+'<div class="wrap">';
  if(!S.me){
    h+='<div class="empty" style="margin-top:26px"><div class="ei">'+svgIc(IC.user)+'</div><b>'+(lang==="bn"?"স্বাগতম":"Welcome")+'</b><p>'+(lang==="bn"?"অর্ডার, উইশলিস্ট ও অফারের জন্য অ্যাকাউন্ট খুলুন অথবা লগইন করুন।":"Create an account or login for orders, wishlist and offers.")+'</p><button class="btn btnAcc" id="goLogin">'+t("login")+" / "+t("register")+"</button></div>";
  }else{
    var pf=S.profile||{};
    h+='<div class="sec" style="margin-top:10px"><div><div class="eyebrow">'+(lang==="bn"?"আমার অ্যাকাউন্ট":"My Account")+'</div><h3>'+esc(pf.name||t("account"))+"</h3></div></div>";
    h+='<div class="card"><div style="display:flex;gap:16px;align-items:center"><div class="avatar">'+esc((pf.name||"K").slice(0,1).toUpperCase())+'</div><div style="min-width:0"><b class="serif" style="font-size:19px">'+esc(pf.name||"")+'</b><div class="mut">'+esc(pf.email||"")+(pf.phone?"<br>"+esc(pf.phone):"")+(pf.district?" · "+esc(pf.district):"")+"</div></div></div></div>";
    h+='<div class="menuList">'+
     '<button id="myOrdersBtn">'+ic("box")+t("myOrders")+'<span class="chev">'+svgIc(IC.chev)+"</span></button>"+
     '<button id="wishBtn2">'+ic("heart")+t("wish")+'<span class="chev">'+svgIc(IC.chev)+"</span></button>"+
     '<button id="catsBtn2">'+ic("grid")+t("cats")+'<span class="chev">'+svgIc(IC.chev)+"</span></button>"+
     '<button id="voucherBtn2">'+ic("ticket")+(lang==="bn"?"আমার ভাউচার":"My Vouchers")+'<span class="chev">'+svgIc(IC.chev)+"</span></button></div>";
    h+='<div class="card"><div class="eyebrow">'+(lang==="bn"?"ব্যক্তিগত তথ্য":"Personal Details")+'</div><h3 style="margin:4px 0 2px;font-size:21px">'+(lang==="bn"?"নাম ও ঠিকানা":"Name & Address")+'</h3>'+
     '<label>'+t("name")+'</label><input id="acName" value="'+esc(pf.name||"")+'">'+
     '<label>'+t("phone")+'</label><input id="acPhone" inputmode="tel" placeholder="01XXXXXXXXX" value="'+esc(pf.phone||"")+'">'+
     '<label>'+t("district")+'</label>'+districtSelect("acDistrict",pf.district||"")+
     '<label>'+t("address")+'</label><textarea id="acAddress" rows="3" placeholder="'+(lang==="bn"?"বাসা/হোল্ডিং, রোড, এলাকা, থানা":"House, road, area, thana")+'">'+esc(pf.address||"")+'</textarea>'+
     '<button class="btn btnAcc" id="saveAddr">'+svgIc(IC.check)+t("saveAddr")+"</button></div>";
    h+='<button class="btn btn3" id="logoutBtn" style="color:var(--red)">'+svgIc(IC.logout)+t("logout")+"</button>";
    h+='<p class="mut" style="text-align:center;margin-top:18px">Kena Kata Shop v1.6</p>';
  }
  h+="</div>"+nav();$("app").innerHTML=h;
  var gl=$("goLogin");if(gl)gl.onclick=function(){go("auth")};
  var sa=$("saveAddr");if(sa)sa.onclick=function(){
    var patch={name:$("acName").value.trim(),phone:$("acPhone").value.trim(),district:$("acDistrict").value,address:$("acAddress").value.trim()};
    if(!patch.name){toast(lang==="bn"?"নাম দিন":"Enter your name");return}
    if(patch.phone&&!/^01[3-9]\d{8}$/.test(patch.phone)){toast(lang==="bn"?"সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)":"Enter a valid mobile number");return}
    SB.update("profiles","id=eq."+S.me.id,patch).then(function(){Object.assign(S.profile,patch);toast(lang==="bn"?"তথ্য সেভ হয়েছে":"Saved")}).catch(function(e){toast(e.message)});
  };
  var mo=$("myOrdersBtn");if(mo)mo.onclick=function(){go("orders")};
  var cb=$("catsBtn2");if(cb)cb.onclick=function(){go("cats")};
  var wb=$("wishBtn2");if(wb)wb.onclick=function(){go("wish")};
  var vb=$("voucherBtn2");if(vb)vb.onclick=openVouchers;
  var lo=$("logoutBtn");if(lo)lo.onclick=function(){SB.signOut().then(function(){S.me=null;S.profile=null;S.wish=[];S.orders=[];go("home")})};
}
var authMode="login";
function authField(id,label,icon,inner,step,extraCls){
  return '<div class="field '+(extraCls||"")+'" data-field="'+id+'" data-step="'+(step||1)+'">'+
   '<div class="fLabel">'+label+'</div><div class="fBox'+(inner.indexOf("<textarea")>=0?" area":"")+'">'+
   '<span class="fIc">'+svgIc(IC[icon]||IC.user)+'</span>'+inner+
   '<span class="fCheck">'+svgIc(IC.check)+'</span></div></div>';
}
function authPass(id,label,step,meter){
  var h=authField(id,label,"lock",'<input id="'+id+'" type="password" autocomplete="'+(id==="auPass"&&authMode==="login"?"current-password":"new-password")+'"><button type="button" class="fEye" data-eye="'+id+'" aria-label="show password">'+svgIc(IC.eye)+'</button>',step,"hasEye");
  if(meter)h+='<div class="passMeter" id="passMeter"><div class="bars"><i></i><i></i><i></i><i></i></div><span class="pmlb" id="passMeterLb"></span></div>';
  return h;
}
function passScore(p){
  if(!p)return 0;var sc=0;
  if(p.length>=6)sc++;if(p.length>=10)sc++;
  if(/[a-z]/.test(p)&&/[A-Z]/.test(p))sc++;
  if(/\d/.test(p)&&/[^A-Za-z0-9]/.test(p))sc++;
  else if(/\d/.test(p)&&p.length>=8)sc++;
  return Math.min(4,sc);
}
window.__kk.passScore=passScore;
function authHero(reg){
  return '<div class="authHero"><div class="authMark">KK</div>'+
   '<div class="eyebrow">'+(lang==="bn"?"কেনা কাটা শপ · প্রিমিয়াম কেনাকাটা":"Kena Kata Shop · Premium Shopping")+'</div>'+
   '<h3 class="authTitle">'+(reg?(lang==="bn"?'অ্যাকাউন্ট <span>খুলুন</span>':'Create your <span>Account</span>')
     :(lang==="bn"?'আবার <span>স্বাগতম</span>':'Welcome <span>back</span>'))+'</h3>'+
   '<p class="authSub">'+(reg?(lang==="bn"?"আপনার তথ্য দিন — অর্ডারের সময় নাম, নম্বর ও ঠিকানা অটো বসে যাবে।":"Your details auto-fill at checkout, every time.")
     :(lang==="bn"?"Gmail অথবা মোবাইল নম্বর দিয়ে লগইন করে কেনাকাটা চালিয়ে যান।":"Login with your Gmail or mobile number to continue shopping."))+'</p>'+
   '<div class="authRule"></div></div>';
}
function stepBar(){
  var steps=[[lang==="bn"?"তথ্য":"Details"],[lang==="bn"?"ঠিকানা":"Address"],[lang==="bn"?"পাসওয়ার্ড":"Password"]];
  var h='<div class="stepBar" id="stepBar">';
  steps.forEach(function(st,i){
    if(i)h+='<div class="sline" data-sline="'+i+'"><i></i></div>';
    h+='<div class="stp'+(i===0?" on":"")+'" data-stp="'+(i+1)+'"><div class="sdot">'+(i+1)+'</div><div class="slb">'+st[0]+'</div></div>';
  });
  return h+'</div>';
}
function renderAuth(){
  var reg=authMode==="register";
  var req=' <span class="req">*</span>';
  var h=header(false)+'<div class="authPage">'+authHero(reg)+'<div class="authCard">';
  h+='<div class="authProgress"><i id="authProg"></i></div>';
  if(reg){
    h+=stepBar();
    h+=authField("auName",(lang==="bn"?"পূর্ণ নাম":"Full name")+req,"user",'<input id="auName" autocomplete="name" placeholder="'+(lang==="bn"?"আপনার নাম":"Your name")+'">',1);
    h+=authField("auPhone",(lang==="bn"?"মোবাইল নম্বর":"Mobile number")+req,"phone",'<input id="auPhone" inputmode="tel" autocomplete="tel" placeholder="01XXXXXXXXX">',1);
    h+=authField("auEmail","Gmail"+req,"mail",'<input id="auEmail" type="email" autocomplete="email" placeholder="example@gmail.com">',1);
    h+=authField("auDistrict",t("district")+req,"pin",districtSelect("auDistrict",""),2);
    h+=authField("auAddress",(lang==="bn"?"পূর্ণ ঠিকানা":"Full address")+req,"home",'<textarea id="auAddress" rows="3" placeholder="'+(lang==="bn"?"বাসা/হোল্ডিং, রোড, এলাকা, থানা":"House, road, area, thana")+'"></textarea>',2);
    h+=authPass("auPass",(lang==="bn"?"পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)":"Password (6+ characters)")+req,3,true);
    h+=authPass("auPass2",(lang==="bn"?"পাসওয়ার্ড আবার দিন":"Confirm password")+req,3,false);
    h+='<label class="terms"><input type="checkbox" id="auTerms"><span class="tBox">'+svgIc(IC.check)+'</span><span class="tTx">'+
       (lang==="bn"?"আমি শর্তাবলী ও গোপনীয়তা নীতিতে সম্মত আছি":"I agree to the Terms & Privacy Policy")+"</span></label>";
  }else{
    h+=authField("auId",t("emailOrPhone"),"mail",'<input id="auId" autocomplete="username" placeholder="example@gmail.com / 01XXXXXXXXX">',1);
    h+=authPass("auPass",t("password"),1,false);
  }
  h+='<button class="btn authBtn" id="auBtn">'+svgIc(reg?IC.spark:IC.lock)+(reg?t("register"):t("login"))+"</button>";
  h+='<button class="authSwitch" id="auSwitch">'+(reg?(lang==="bn"?"অ্যাকাউন্ট আছে? <b>লগইন করুন</b>":"Already have an account? <b>Login</b>")
       :(lang==="bn"?"নতুন এসেছেন? <b>অ্যাকাউন্ট খুলুন</b>":"New here? <b>Create account</b>"))+"</button>";
  h+='<div class="authTrust"><span>'+svgIc(IC.shield)+(lang==="bn"?"নিরাপদ পেমেন্ট":"Safe Payment")+'</span><span>'+
     svgIc(IC.truck)+(lang==="bn"?"দ্রুত ডেলিভারি":"Fast Delivery")+'</span><span>'+svgIc(IC.ret)+
     (lang==="bn"?"ফ্রি রিটার্ন":"Free Return")+"</span></div>";
  h+="</div></div>"+nav();
  $("app").innerHTML=h;bindEyes();bindAuthLive(reg);
  $("auSwitch").onclick=function(){authMode=reg?"login":"register";window.scrollTo(0,0);render()};
  $("auBtn").onclick=function(){
    var btn=$("auBtn");
    if(reg){
      var name=$("auName").value.trim(),phone=$("auPhone").value.trim(),email=$("auEmail").value.trim().toLowerCase(),
          district=$("auDistrict").value,address=$("auAddress").value.trim(),
          pass=$("auPass").value,pass2=$("auPass2").value;
      if(name.length<3){toast(lang==="bn"?"পূর্ণ নাম দিন":"Enter your full name");return}
      if(!/^01[3-9]\d{8}$/.test(phone)){toast(lang==="bn"?"সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)":"Enter a valid mobile number (01XXXXXXXXX)");return}
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){toast(lang==="bn"?"সঠিক Gmail দিন":"Enter a valid Gmail");return}
      if(!district){toast(lang==="bn"?"জেলা বেছে নিন":"Select your district");return}
      if(address.length<8){toast(lang==="bn"?"পূর্ণ ঠিকানা দিন":"Enter your full address");return}
      if(pass.length<6){toast(lang==="bn"?"পাসওয়ার্ড কমপক্ষে ৬ অক্ষর দিন":"Password must be 6+ characters");return}
      if(pass!==pass2){toast(lang==="bn"?"দুই পাসওয়ার্ড মিলছে না":"Passwords do not match");return}
      if(!$("auTerms").checked){toast(lang==="bn"?"শর্তাবলীতে সম্মতি দিন":"Please accept the Terms");return}
      btn.disabled=true;
      var meta={name:name,phone:phone,district:district,address:address};
      localStorage.setItem("kk_pending_profile",JSON.stringify(meta));
      SB.signUp(email,pass,meta).then(function(){return afterLogin()})
       .then(function(){toast(lang==="bn"?"অ্যাকাউন্ট তৈরি হয়েছে, স্বাগতম":"Account created, welcome");go("home")})
       .catch(function(e){btn.disabled=false;toast(e.message)});
    }else{
      var id=$("auId").value.trim(),pass=$("auPass").value;
      var isPhone=/^01[3-9]\d{8}$/.test(id);
      var email=isPhone?id+"@phone.kenakatashop.app":id.toLowerCase();
      if(!id||pass.length<6){toast(lang==="bn"?"সঠিক তথ্য দিন, পাসওয়ার্ড কমপক্ষে ৬ অক্ষর":"Enter valid info, password 6+ chars");return}
      btn.disabled=true;
      SB.signIn(email,pass).then(function(){return afterLogin()})
       .then(function(){toast(lang==="bn"?"স্বাগতম":"Welcome back");go("home")})
       .catch(function(e){btn.disabled=false;toast(e.message)});
    }
  };
}
function bindAuthLive(reg){
  var valid={
    auName:function(v){return v.trim().length>=3},
    auPhone:function(v){return /^01[3-9]\d{8}$/.test(v.trim())},
    auEmail:function(v){return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim())},
    auDistrict:function(v){return !!v},
    auAddress:function(v){return v.trim().length>=8},
    auPass:function(v){return v.length>=6},
    auPass2:function(v){var p=$("auPass");return v.length>=6&&p&&v===p.value},
    auId:function(v){return /^01[3-9]\d{8}$/.test(v.trim())||/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim())}
  };
  var ids=reg?["auName","auPhone","auEmail","auDistrict","auAddress","auPass","auPass2"]:["auId","auPass"];
  var stepOf={auName:1,auPhone:1,auEmail:1,auDistrict:2,auAddress:2,auPass:3,auPass2:3};
  function setStep(n){
    each("[data-stp]",function(el){
      var s=Number(el.getAttribute("data-stp"));
      var done=false;
      if(reg){
        var group=ids.filter(function(id){return stepOf[id]===s});
        done=group.length&&group.every(function(id){var el2=$(id);return el2&&valid[id](el2.value)});
      }
      el.classList.toggle("done",!!done);
      el.classList.toggle("on",s===n&&!done);
      el.querySelector(".sdot").innerHTML=done?svgIc(IC.check):String(s);
    });
    each("[data-sline]",function(el){
      var s=Number(el.getAttribute("data-sline"));
      var group=ids.filter(function(id){return stepOf[id]<s});
      el.classList.toggle("full",group.length&&group.every(function(id){var e=$(id);return e&&valid[id](e.value)}));
    });
  }
  function refresh(){
    var okCount=0;
    ids.forEach(function(id){
      var inp=$(id);if(!inp)return;
      var ok=valid[id](inp.value);if(ok)okCount++;
      var f=document.querySelector('[data-field="'+id+'"]');
      if(f)f.classList.toggle("ok",ok);
    });
    var total=ids.length+(reg?1:0);
    if(reg&&$("auTerms")&&$("auTerms").checked)okCount++;
    var prog=$("authProg");if(prog)prog.style.width=Math.round(okCount/total*100)+"%";
    if(reg){
      var p=$("auPass")?$("auPass").value:"",sc=passScore(p);
      var bars=document.querySelectorAll("#passMeter .bars i");
      Array.prototype.forEach.call(bars,function(b,i){b.className=i<sc?("on"+sc):""});
      var lb=$("passMeterLb");
      if(lb)lb.textContent=!p?"":(sc<=1?(lang==="bn"?"দুর্বল":"Weak"):sc===2?(lang==="bn"?"মোটামুটি":"Fair"):sc===3?(lang==="bn"?"ভালো":"Good"):(lang==="bn"?"শক্তিশালী":"Strong"));
    }
  }
  ids.forEach(function(id){
    var inp=$(id);if(!inp)return;
    inp.addEventListener("input",refresh);
    inp.addEventListener("change",refresh);
    inp.addEventListener("focus",function(){if(reg)setStep(stepOf[id]||1)});
  });
  var terms=$("auTerms");if(terms)terms.addEventListener("change",refresh);
  if(reg){
    window.__authScroll=function(){
      if(S.view.kind!=="auth"){window.removeEventListener("scroll",window.__authScroll);return}
      var mid=window.scrollY+window.innerHeight*0.42,cur=1;
      ids.forEach(function(id){
        var f=document.querySelector('[data-field="'+id+'"]');
        if(f&&f.getBoundingClientRect().top+window.scrollY<mid)cur=stepOf[id]||cur;
      });
      setStep(cur);
    };
    window.addEventListener("scroll",window.__authScroll,{passive:true});
    setStep(1);
  }
  refresh();
}
function afterLogin(){
  var u=SB.user();if(!u)return Promise.resolve();
  S.me=u;
  return SB.select("profiles","select=*&id=eq."+u.id).then(function(rows){
    S.profile=rows&&rows[0]||{name:"",email:u.email};
    var meta=(u.user_metadata||{});
    var pending=null;try{pending=JSON.parse(localStorage.getItem("kk_pending_profile")||"null")}catch(e){}
    var src=pending||meta;
    var patch={};
    ["name","phone","district","address"].forEach(function(k){
      if(src&&src[k]&&!S.profile[k])patch[k]=src[k];
    });
    var done=function(){
      if(S.profile.is_banned){toast(lang==="bn"?"অ্যাকাউন্ট বন্ধ করা হয়েছে":"Account banned");return SB.signOut().then(function(){S.me=null;S.profile=null})}
      loadWish();loadOrders();loadData();
    };
    if(Object.keys(patch).length){
      return SB.update("profiles","id=eq."+u.id,patch).then(function(){
        Object.assign(S.profile,patch);localStorage.removeItem("kk_pending_profile");return done();
      }).catch(function(){return done()});
    }
    localStorage.removeItem("kk_pending_profile");
    return done();
  });
}
function loadData(){
  return Promise.all([
    SB.select("categories","select=*&is_active=eq.true&order=sort.asc"),
    SB.select("products","select=*&is_published=eq.true&order=created_at.desc&limit=200"),
    SB.select("banners","select=*&is_active=eq.true&order=sort.asc").catch(function(){return[]}),
    SB.select("vouchers","select=*&is_active=eq.true&order=created_at.desc").catch(function(){return[]})
  ]).then(function(r){S.cats=r[0]||[];S.products=r[1]||[];S.banners=r[2]||[];S.vouchers=r[3]||[]});
}
function gate(title,text,btn){
  $("app").innerHTML='<div class="gate"><img src="splash.jpg"><h2>'+esc(title)+"</h2><p>"+esc(text)+"</p>"+(btn?'<button class="btn" id="gateBtn" style="max-width:280px">'+esc(btn)+"</button>":"")+"</div>";
  var b=$("gateBtn");if(b)b.onclick=function(){location.reload()};
}
window.__onBack=function(){
  if(S.view.kind!=="home"){go("home");return true}return false;
};
function skeletonHtml(){
  var card='<div class="sk" style="aspect-ratio:1"></div>';
  return '<div class="skel"><div class="sk" style="height:44px;margin-bottom:12px"></div><div class="sk" style="height:130px;margin-bottom:12px"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+card+card+card+card+"</div></div>";
}
function boot(){
  $("app").innerHTML='<div class="splash"><img src="splash.jpg"></div>';
  setTimeout(function(){if(document.querySelector(".splash"))$("app").innerHTML=skeletonHtml()},1100);
  var started=Date.now();
  function done(fn){var wait=Math.max(0,1300-(Date.now()-started));setTimeout(fn,wait)}
  if(!SB.configured()){done(function(){gate(t("setupPending"),t("setupText"),t("retry"))});return}
  SB.ping().then(function(settings){
    S.settings=settings||{};
    return loadData();
  }).then(function(){
    var u=SB.user();
    if(u)return SB.ensureFreshSession().then(afterLogin).catch(function(){S.me=null});
  }).then(function(){done(function(){render()})})
  .catch(function(){done(function(){gate(t("noNet"),lang==="bn"?"ইন্টারনেট চালু করে আবার চেষ্টা করুন":"Turn on internet and retry",t("retry"))})});
}
document.addEventListener("DOMContentLoaded",function(){
  boot();
  var startY=0,pulling=false;
  document.addEventListener("touchstart",function(e){if(window.scrollY<=0&&S.view.kind==="home"){startY=e.touches[0].clientY;pulling=true}},{passive:true});
  document.addEventListener("touchend",function(e){
    if(!pulling)return;pulling=false;
    var dy=e.changedTouches[0].clientY-startY;
    if(dy>78&&window.scrollY<=0){
      var ptr=document.getElementById("ptr");
      if(!ptr){ptr=document.createElement("div");ptr.id="ptr";ptr.innerHTML='<div class="ring"></div>';document.body.appendChild(ptr)}
      ptr.style.display="flex";
      loadData().then(function(){ptr.style.display="none";if(S.view.kind==="home"){renderHome();bindCommon()}toast(lang==="bn"?"আপডেট হয়েছে":"Refreshed")})
      .catch(function(){ptr.style.display="none"});
    }
  },{passive:true});
});
})();
