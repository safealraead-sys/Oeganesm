const stores=[
{id:"time",name:"دار الوقت للساعات",cat:"إكسسوارات",tagline:"أناقة الوقت تبدأ من هنا",img:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1000&q=85",description:"تشكيلة مختارة من الساعات الكلاسيكية والعصرية التي تجمع الدقة والأناقة.",products:[
{id:"watch1",name:"ساعة كلاسيكية جلدية",price:85000,category:"ساعات",rating:"4.8",desc:"ساعة أنيقة بتصميم كلاسيكي وسوار جلدي مريح، مناسبة للاستخدام اليومي والمناسبات.",features:["تصميم كلاسيكي أنيق","سوار جلدي مريح","واجهة واضحة وسهلة القراءة","مناسبة للإهداء"],images:["https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1000&q=85","https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1000&q=85","https://images.unsplash.com/photo-1508685096489-7acce5a8f7c4?auto=format&fit=crop&w=1000&q=85"]},
{id:"watch2",name:"ساعة معدنية فضية",price:112000,category:"ساعات",rating:"4.9",desc:"ساعة معدنية بلمسة راقية وتفاصيل دقيقة.",features:["هيكل معدني","مظهر أنيق","قفل قابل للتعديل"],images:["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85","https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?auto=format&fit=crop&w=1000&q=85"]},
{id:"watch3",name:"ساعة يومية عصرية",price:69000,category:"ساعات",rating:"4.7",desc:"خيار عملي بتصميم عصري يناسب مختلف الإطلالات.",features:["تصميم خفيف","مناسبة للاستخدام اليومي","هدية جميلة"],images:["https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=1000&q=85","https://images.unsplash.com/photo-1508685096489-7acce5a8f7c4?auto=format&fit=crop&w=1000&q=85"]}
]},
{id:"home",name:"لمسة للمنزل",cat:"المنزل",tagline:"تفاصيل تجعل المكان أجمل",img:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",description:"قطع ديكور واختيارات منزلية تضيف دفئاً وأناقة إلى مساحتك.",products:[
{id:"lamp",name:"مصباح طاولة ديكوري",price:42000,category:"ديكور",rating:"4.8",desc:"مصباح أنيق يمنح المكان إضاءة دافئة ولمسة جمالية.",features:["إضاءة دافئة","تصميم ديكوري","مناسب لغرفة النوم والمعيشة"],images:["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=85","https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=85"]},
{id:"vase",name:"مزهرية عصرية",price:28000,category:"ديكور",rating:"4.6",desc:"مزهرية بتصميم بسيط ينسجم مع الديكورات الحديثة.",features:["تصميم أنيق","سهلة التنسيق","قطعة ديكور مميزة"],images:["https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=1000&q=85","https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=85"]}
]},
{id:"tech",name:"تقنية بلس",cat:"تقنية",tagline:"تقنية أقرب لأسلوبك",img:"https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1000&q=85",description:"إكسسوارات وأجهزة تقنية مختارة لتسهيل تفاصيل يومك.",products:[
{id:"headphones",name:"سماعات لاسلكية",price:67000,category:"صوتيات",rating:"4.7",desc:"سماعات لاسلكية بتصميم مريح للاستماع أثناء التنقل.",features:["اتصال لاسلكي","تصميم مريح","مناسبة للاستخدام اليومي"],images:["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85","https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=85"]},
{id:"smartwatch",name:"ساعة ذكية",price:110000,category:"أجهزة",rating:"4.9",desc:"ساعة ذكية بمظهر عصري لترافق نشاطك اليومي.",features:["تصميم عصري","واجهة واضحة","سوار مريح"],images:["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85","https://images.unsplash.com/photo-1508685096489-7acce5a8f7c4?auto=format&fit=crop&w=1000&q=85"]}
]},
{id:"care",name:"بيت العناية",cat:"العناية",tagline:"اهتمامك يبدأ من التفاصيل",img:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85",description:"منتجات عناية يومية مختارة لتجعل روتينك أكثر راحة.",products:[
{id:"carekit",name:"مجموعة عناية يومية",price:35000,category:"عناية",rating:"4.8",desc:"مجموعة عناية بتقديم أنيق للاستخدام اليومي.",features:["مجموعة متكاملة","تغليف أنيق","مناسبة للإهداء"],images:["https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85","https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1000&q=85"]},
{id:"perfume",name:"عطر بتصميم أنيق",price:48000,category:"عطور",rating:"4.7",desc:"عطر بتصميم زجاجة أنيق يناسب رف العطور الخاص بك.",features:["زجاجة أنيقة","مناسب للإهداء","تصميم راقٍ"],images:["https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1000&q=85","https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1000&q=85"]}
]}
];

// Apply demo dashboard edits saved in this browser.
try{
 const saved=JSON.parse(localStorage.getItem("originalStoreOverrides")||"{}");
 stores.forEach(s=>{
   if(saved[s.id]){
     if(saved[s.id].name) s.name=saved[s.id].name;
     if(saved[s.id].description) s.description=saved[s.id].description;
     if(Array.isArray(saved[s.id].products)) s.products=saved[s.id].products;
     if(saved[s.id].img) s.img=saved[s.id].img;
   }
 });
}catch(e){ console.warn("تعذر تحميل تعديلات لوحة المتجر",e); }

const fmt=n=>new Intl.NumberFormat("ar-IQ").format(n)+" د.ع";
let cart=JSON.parse(localStorage.getItem("originalCart")||"[]");
function saveCart(){localStorage.setItem("originalCart",JSON.stringify(cart));
const shopGrid=document.getElementById("shopGrid");
if(shopGrid){
  shopGrid.innerHTML=stores.map(s=>`
    <a class="shop-card" href="shop.html?id=${s.id}">
      <div class="shop-image">
        <img src="${s.img}" alt="${s.name}" loading="lazy">
        <span class="shop-type">${s.cat}</span>
      </div>
      <div class="shop-info">
        <h3>${s.name}</h3>
        <p>${s.tagline}</p>
        <div class="shop-foot"><span>${s.products.length} منتجات تجريبية</span><span>زيارة المحل ←</span></div>
      </div>
    </a>`).join("");
}

renderCart();}
function renderCart(){const count=cart.reduce((s,x)=>s+x.qty,0);document.querySelectorAll("#cartCount").forEach(x=>x.textContent=count);const items=document.getElementById("cartItems");if(items)items.innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><img src="${x.img}" alt=""><div><b>${x.name}</b><small>${fmt(x.price)} × ${x.qty}</small></div><button data-remove="${x.id}">حذف</button></div>`).join(""):'<p class="empty">سلتك فارغة حالياً.</p>';const total=cart.reduce((s,x)=>s+x.price*x.qty,0);const t=document.getElementById("cartTotal");if(t)t.textContent=fmt(total);}
function showToast(s){const t=document.getElementById("toast");if(!t)return;t.textContent=s;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
document.addEventListener("click",e=>{const rem=e.target.closest("[data-remove]");if(rem){cart=cart.filter(x=>x.id!==rem.dataset.remove);saveCart();}});
const drawer=document.getElementById("cartDrawer"),overlay=document.getElementById("overlay");function openCart(){drawer?.classList.add("open");overlay?.classList.add("show")}function closeCart(){drawer?.classList.remove("open");overlay?.classList.remove("show")}
document.getElementById("cartOpen")?.addEventListener("click",openCart);document.getElementById("cartClose")?.addEventListener("click",closeCart);overlay?.addEventListener("click",closeCart);
document.getElementById("checkout")?.addEventListener("click",()=>showToast(cart.length?"هذه نسخة عرض فقط — لم يتم إرسال طلب":"أضف منتجات إلى السلة أولاً"));
document.getElementById("searchBtn")?.addEventListener("click",()=>{document.getElementById("searchModal").classList.add("show");document.getElementById("globalSearch").focus()});
document.getElementById("searchClose")?.addEventListener("click",()=>document.getElementById("searchModal").classList.remove("show"));
document.getElementById("globalSearch")?.addEventListener("input",e=>{const q=e.target.value.trim();const out=document.getElementById("searchResults");if(!q){out.innerHTML="";return}let hits=[];stores.forEach(s=>{if(s.name.includes(q))hits.push(`<a href="shop.html?id=${s.id}">متجر: ${s.name}</a>`);s.products.forEach(p=>{if(p.name.includes(q))hits.push(`<a href="product.html?shop=${s.id}&product=${p.id}">منتج: ${p.name} — ${fmt(p.price)}</a>`)})});out.innerHTML=hits.join("")||"<small>لا توجد نتائج.</small>";});

const shopGrid=document.getElementById("shopGrid");
if(shopGrid){
  shopGrid.innerHTML=stores.map(s=>`
    <a class="shop-card" href="shop.html?id=${s.id}">
      <div class="shop-image">
        <img src="${s.img}" alt="${s.name}" loading="lazy">
        <span class="shop-type">${s.cat}</span>
      </div>
      <div class="shop-info">
        <h3>${s.name}</h3>
        <p>${s.tagline}</p>
        <div class="shop-foot"><span>${s.products.length} منتجات تجريبية</span><span>زيارة المحل ←</span></div>
      </div>
    </a>`).join("");
}

renderCart();