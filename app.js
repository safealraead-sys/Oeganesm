const products=[
{id:1,name:"ساعة كلاسيكية",cat:"إكسسوارات",price:85000,old:99000,tag:"اختيار مميز",img:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=85"},
{id:2,name:"مصباح ديكوري",cat:"منزل",price:42000,tag:"الأكثر أناقة",img:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85"},
{id:3,name:"سماعات لاسلكية",cat:"تقنية",price:67000,tag:"جديد",img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85"},
{id:4,name:"مجموعة عناية",cat:"عناية",price:35000,tag:"عناية يومية",img:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=85"},
{id:5,name:"حقيبة أنيقة",cat:"إكسسوارات",price:59000,tag:"ستايل",img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85"},
{id:6,name:"مزهرية فاخرة",cat:"منزل",price:28000,tag:"لمسة منزلية",img:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=800&q=85"},
{id:7,name:"ساعة ذكية",cat:"تقنية",price:110000,tag:"تقنية",img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85"},
{id:8,name:"عطر يومي",cat:"عناية",price:48000,tag:"رائحة مميزة",img:"https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=85"}
];
let cart=[];let activeFilter="الكل";let searchTerm="";
const money=n=>new Intl.NumberFormat("ar-IQ").format(n)+" د.ع";
const grid=document.getElementById("productGrid");
function renderProducts(){const shown=products.filter(p=>(activeFilter==="الكل"||p.cat===activeFilter)&&(p.name.includes(searchTerm)||p.cat.includes(searchTerm)));grid.innerHTML=shown.map(p=>`<article class="product-card"><div class="product-photo"><img src="${p.img}" alt="${p.name}" loading="lazy"><span class="tag">${p.tag}</span></div><div class="product-info"><small>${p.cat}</small><h3>${p.name}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}" aria-label="أضف للسلة">+</button></div></div></article>`).join("")||'<p>لا توجد منتجات تطابق بحثك.</p>';}
function updateCart(){document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);document.getElementById("cartTotal").textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0));document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><img src="${x.img}" alt=""><div><b>${x.name}</b><small>${money(x.price)} × ${x.qty}</small></div><button data-remove="${x.id}">حذف</button></div>`).join(""):'<p class="empty">سلتك فارغة حالياً.</p>';}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
grid.addEventListener("click",e=>{const id=Number(e.target.dataset.add);if(!id)return;const p=products.find(x=>x.id===id),found=cart.find(x=>x.id===id);found?found.qty++:cart.push({...p,qty:1});updateCart();toast("تمت إضافة المنتج إلى السلة");});
document.getElementById("cartItems").addEventListener("click",e=>{const id=Number(e.target.dataset.remove);if(id){cart=cart.filter(x=>x.id!==id);updateCart();}});
document.querySelectorAll(".filter,.category-card").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));renderProducts();document.getElementById("products").scrollIntoView({behavior:"smooth"});}));
const drawer=document.getElementById("cartDrawer"),overlay=document.getElementById("overlay");function openCart(){drawer.classList.add("open");overlay.classList.add("show")}function closeCart(){drawer.classList.remove("open");overlay.classList.remove("show")}
document.getElementById("openCart").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;overlay.onclick=closeCart;
document.getElementById("checkout").onclick=()=>toast(cart.length?"هذه نسخة عرض فقط — لم يتم إرسال الطلب":"أضف منتجات إلى السلة أولاً");
document.getElementById("searchToggle").onclick=()=>document.getElementById("searchStrip").classList.toggle("show");
document.getElementById("clearSearch").onclick=()=>{document.getElementById("searchStrip").classList.remove("show");document.getElementById("searchInput").value="";searchTerm="";renderProducts()};
document.getElementById("searchInput").addEventListener("input",e=>{searchTerm=e.target.value.trim();renderProducts();});
document.getElementById("menuToggle").onclick=()=>document.querySelector("nav").classList.toggle("show");
document.getElementById("newsletterForm").onsubmit=e=>{e.preventDefault();document.getElementById("newsletterMsg").textContent="شكراً لاهتمامك بـ ORIGINAL.";e.target.reset()};
renderProducts();updateCart();