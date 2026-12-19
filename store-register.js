const supabaseClient = window.supabase.createClient(window.ORIGINAL_SUPABASE_URL, window.ORIGINAL_SUPABASE_PUBLISHABLE_KEY);
const form=document.getElementById("storeRegisterForm");
const message=document.getElementById("registerMessage");
const val=id=>document.getElementById(id).value.trim();
function say(text,isError=false){message.textContent=text;message.style.background=isError?"#fff0ed":"#edf5ed";message.style.color=isError?"#8d3025":"#245b32";message.classList.add("show");}
function applicationData(userId){return {owner_id:userId,name:val("storeName"),category:val("storeCategory"),phone:val("ownerPhone"),address:val("storeAddress"),description:val("storeDescription"),status:"pending"};}
async function submitApplication(user){const {data,error}=await supabaseClient.from("stores").insert(applicationData(user.id)).select("id").single();if(error)throw error;say("تم إرسال طلب فتح متجرك بنجاح. طلبك الآن بانتظار مراجعة المدير، وسيتم تفعيل المتجر بعد الموافقة.");form.reset();}
form.addEventListener("submit",async e=>{e.preventDefault();const button=document.getElementById("signupSubmit");button.disabled=true;button.textContent="جارٍ إنشاء الحساب...";
try{
 const {data,error}=await supabaseClient.auth.signUp({email:val("ownerEmail"),password:document.getElementById("ownerPassword").value,options:{data:{full_name:val("ownerName"),phone:val("ownerPhone")}}});
 if(error)throw error;
 if(data.session){await submitApplication(data.user);}
 else{say("تم إنشاء الحساب. افتح بريدك الإلكتروني وأكّد الحساب، ثم ارجع إلى هذه الصفحة واضغط «عندي حساب — دخول وإرسال الطلب» لإرسال طلب المتجر.");}
}catch(err){say("تعذّر إكمال التسجيل: "+(err.message||"حدث خطأ غير معروف"),true);}
finally{button.disabled=false;button.textContent="إنشاء حساب وإرسال الطلب";}
});
document.getElementById("loginSubmit").addEventListener("click",async()=>{
 const button=document.getElementById("loginSubmit");button.disabled=true;button.textContent="جارٍ تسجيل الدخول...";
 try{const {data,error}=await supabaseClient.auth.signInWithPassword({email:val("ownerEmail"),password:document.getElementById("ownerPassword").value});if(error)throw error;await submitApplication(data.user);}
 catch(err){say("تعذّر تسجيل الدخول أو إرسال الطلب: "+(err.message||"تحقق من البريد وكلمة المرور وأكّد بريدك الإلكتروني."),true);}
 finally{button.disabled=false;button.textContent="عندي حساب — دخول وإرسال الطلب";}
});
