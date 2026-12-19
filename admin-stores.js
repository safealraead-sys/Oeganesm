const sb=window.supabase.createClient(window.ORIGINAL_SUPABASE_URL,window.ORIGINAL_SUPABASE_PUBLISHABLE_KEY);
const msg=document.getElementById("adminMessage"),list=document.getElementById("applicationList");
function note(t,error=false){msg.textContent=t;msg.classList.toggle("error",error);}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
async function loadApplications(){
 list.innerHTML='<div class="empty-list">جارٍ تحميل الطلبات...</div>';
 const {data:{user}}=await sb.auth.getUser();if(!user){list.innerHTML='<div class="empty-list">سجّل الدخول أولاً.</div>';return;}
 const {data:profile,error:pe}=await sb.from("profiles").select("role").eq("id",user.id).single();
 if(pe||profile?.role!=="admin"){list.innerHTML='<div class="empty-list">هذا الحساب ليس مديراً للمنصة.</div>';note("ليس لديك صلاحية المدير. تأكد من تعيين role = admin لحسابك في Supabase.",true);return;}
 const {data,error}=await sb.from("stores").select("id,name,category,phone,address,description,status,created_at,admin_note").eq("status","pending").order("created_at",{ascending:true});
 if(error){list.innerHTML='<div class="empty-list">تعذر تحميل الطلبات.</div>';note("خطأ في تحميل الطلبات: "+error.message,true);return;}
 note("تم تسجيل الدخول كمدير. الطلبات الظاهرة بانتظار الموافقة.");
 if(!data.length){list.innerHTML='<div class="empty-list">لا توجد طلبات جديدة حالياً.</div>';return;}
 list.innerHTML=data.map(x=>'<article class="application" data-id="'+esc(x.id)+'"><div><h3>'+esc(x.name)+'</h3><span class="status">بانتظار الموافقة</span><p><b>صاحب المحل:</b> '+esc(x.phone)+'<br><b>القسم:</b> '+esc(x.category)+'<br><b>العنوان:</b> '+esc(x.address)+'<br><b>الوصف:</b> '+esc(x.description||"—")+'</p><small class="meta">تاريخ الطلب: '+new Date(x.created_at).toLocaleString("ar-IQ")+'</small></div><div class="application-actions"><button class="approve" data-action="active">موافقة وتفعيل</button><button class="reject" data-action="rejected">رفض الطلب</button></div></article>').join("");
}
document.getElementById("adminLogin").addEventListener("submit",async e=>{e.preventDefault();const {error}=await sb.auth.signInWithPassword({email:document.getElementById("adminEmail").value.trim(),password:document.getElementById("adminPassword").value});if(error){note("تعذر تسجيل الدخول: "+error.message,true);return;}await loadApplications();});
document.getElementById("refreshApplications").addEventListener("click",loadApplications);
list.addEventListener("click",async e=>{const action=e.target.dataset.action;if(!action)return;const card=e.target.closest(".application");if(!card)return;let admin_note=null;if(action==="rejected"){admin_note=prompt("اكتب سبب الرفض (اختياري):")||"تم رفض الطلب";}e.target.disabled=true;const {error}=await sb.from("stores").update({status:action,admin_note}).eq("id",card.dataset.id).eq("status","pending");if(error){note("تعذر تحديث الطلب: "+error.message,true);e.target.disabled=false;return;}note(action==="active"?"تمت الموافقة وتفعيل المتجر.":"تم رفض الطلب.");await loadApplications();});
(async()=>{const {data:{session}}=await sb.auth.getSession();if(session)await loadApplications();})();