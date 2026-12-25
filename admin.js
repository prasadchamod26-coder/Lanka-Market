const config=window.LANKA_MARKET_SUPABASE;
const client=window.supabase&&config?window.supabase.createClient(config.url,config.publishableKey):null;
const $=id=>document.getElementById(id);
let activeUser=null,loading=false;
function escapeHtml(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function showMessage(id,message){$(id).textContent=message||"";}
function showState(state){
  $("loginPanel").hidden=state!=="login";
  $("dashboard").hidden=state!=="dashboard";
  $("accessDenied").hidden=state!=="denied";
}
async function checkAdmin(user){
  activeUser=user||null;
  if(!user){showState("login");return;}
  showState("login");
  showMessage("loginMessage","පරිපාලක අවසරය පරීක්ෂා කරමින්...");
  const {data,error}=await client.rpc("is_current_user_admin");
  if(error){showMessage("loginMessage","අවසරය පරීක්ෂා කිරීමට නොහැකි වුණා. නැවත උත්සාහ කරන්න.");return;}
  if(data!==true){showState("denied");return;}
  $("adminIdentity").textContent=user.email||"";
  showState("dashboard");
  await loadPending();
}
async function loadPending(){
  if(loading||!activeUser)return;
  loading=true;
  $("refreshButton").disabled=true;
  showMessage("dashboardMessage","දැන්වීම් ලබාගනිමින්...");
  try{
    const {data,error}=await client.from("listings").select("id,user_id,title,description,price,category,district,city,contact_phone,created_at").eq("status","pending").order("created_at",{ascending:true}).limit(100);
    if(error)throw error;
    const items=data||[];
    $("pendingList").innerHTML=items.map(item=>`<article class="listing" data-id="${escapeHtml(item.id)}">
      <h3>${escapeHtml(item.title)}</h3>
      <div class="listing-price">Rs. ${new Intl.NumberFormat("en-LK").format(Number(item.price))}</div>
      <div class="listing-meta"><span>${escapeHtml(item.category)}</span><span>${escapeHtml(item.district)} · ${escapeHtml(item.city)}</span><span>${new Date(item.created_at).toLocaleString("en-LK")}</span></div>
      <p class="listing-description">${escapeHtml(item.description)}</p>
      <div class="listing-contact">දුරකථනය: ${escapeHtml(item.contact_phone)}</div>
      <div class="listing-actions"><button class="button approve" data-action="active" type="button">අනුමත කරන්න</button><button class="button reject" data-action="rejected" type="button">ප්‍රතික්ෂේප කරන්න</button></div>
    </article>`).join("");
    $("emptyPending").hidden=items.length!==0;
    showMessage("dashboardMessage",`පරීක්ෂා කිරීමට දැන්වීම් ${items.length}ක් ඇත.`);
  }catch(err){
    console.error("Admin listing load failed:",err);
    showMessage("dashboardMessage","දැන්වීම් ලබාගැනීමට නොහැකි වුණා. සම්බන්ධතාවය පරීක්ෂා කර නැවත උත්සාහ කරන්න.");
  }finally{
    loading=false;
    $("refreshButton").disabled=false;
  }
}
async function moderate(button){
  const card=button.closest("[data-id]");
  if(!card||button.disabled)return;
  const nextStatus=button.dataset.action;
  const listingId=card.dataset.id;
  if(!["active","rejected"].includes(nextStatus))return;
  const buttons=card.querySelectorAll("button");
  buttons.forEach(b=>b.disabled=true);
  try{
    const {data,error}=await client.from("listings").update({status:nextStatus}).eq("id",listingId).eq("status","pending").select("id").maybeSingle();
    if(error)throw error;
    if(!data)throw new Error("Listing was not updated");
    card.remove();
    const remaining=$("pendingList").querySelectorAll("[data-id]").length;
    $("emptyPending").hidden=remaining!==0;
    showMessage("dashboardMessage",nextStatus==="active"?"දැන්වීම අනුමත කර ප්‍රසිද්ධ කළා.":"දැන්වීම ප්‍රතික්ෂේප කළා.");
  }catch(err){
    console.error("Moderation failed:",err);
    showMessage("dashboardMessage","වෙනස්කම සුරැකීමට නොහැකි වුණා. නැවත උත්සාහ කරන්න.");
    buttons.forEach(b=>b.disabled=false);
  }
}
$("adminLoginForm").addEventListener("submit",async event=>{
  event.preventDefault();
  if(!client){showMessage("loginMessage","දත්ත සම්බන්ධතාවය සූදානම් නැහැ.");return;}
  $("loginButton").disabled=true;
  showMessage("loginMessage","පිවිසෙමින්...");
  try{
    const {data,error}=await client.auth.signInWithPassword({email:$("adminEmail").value.trim(),password:$("adminPassword").value});
    if(error)throw error;
    await checkAdmin(data.user);
  }catch(err){showMessage("loginMessage",err.message||"පිවිසීමට නොහැකි වුණා.");}
  finally{$("loginButton").disabled=false;}
});
$("pendingList").addEventListener("click",event=>{
  const button=event.target.closest("button[data-action]");
  if(button)moderate(button);
});
$("refreshButton").addEventListener("click",loadPending);
async function signOut(){
  if(client)await client.auth.signOut();
  activeUser=null;showState("login");showMessage("loginMessage","");
}
$("logoutButton").addEventListener("click",signOut);
$("deniedLogout").addEventListener("click",signOut);
$("year").textContent=new Date().getFullYear();
if(client){
  client.auth.getSession().then(({data,error})=>{
    if(error){showMessage("loginMessage","ගිණුම් තත්ත්වය පරීක්ෂා කිරීමට නොහැකි වුණා.");return;}
    checkAdmin(data.session?.user||null);
  });
  client.auth.onAuthStateChange((_event,session)=>{
    const user=session?.user||null;
    setTimeout(()=>checkAdmin(user),0);
  });
}else{
  showMessage("loginMessage","Supabase සම්බන්ධතාවය සූදානම් නැහැ.");
}
