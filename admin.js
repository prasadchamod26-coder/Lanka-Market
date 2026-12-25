const config=window.LANKA_MARKET_SUPABASE;
const client=window.supabase&&config?window.supabase.createClient(config.url,config.publishableKey):null;
const $=id=>document.getElementById(id);
let activeUser=null,authCheckId=0,busy=false,currentLanguage=window.lankaUiLanguage?window.lankaUiLanguage():"si";
function setAdminLanguage(language){currentLanguage=language;document.documentElement.lang=language;if(window.lankaTranslateUi)window.lankaTranslateUi(language);$("adminLanguageToggle").textContent=language==="si"?"EN":"සිං";}
$("adminLanguageToggle").addEventListener("click",()=>setAdminLanguage(currentLanguage==="si"?"en":"si"));
setAdminLanguage(currentLanguage);
function escapeHtml(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function showMessage(id,message){$(id).textContent=message||"";}
function showState(state){
  $("loginPanel").hidden=state!=="login";
  $("dashboard").hidden=state!=="dashboard";
  $("accessDenied").hidden=state!=="denied";
}
function formatDate(value){const date=new Date(value);if(Number.isNaN(date.getTime()))return "";const monthsSi=["ජනවාරි","පෙබරවාරි","මාර්තු","අප්‍රේල්","මැයි","ජූනි","ජූලි","අගෝස්තු","සැප්තැම්බර්","ඔක්තෝබර්","නොවැම්බර්","දෙසැම්බර්"],monthsEn=["January","February","March","April","May","June","July","August","September","October","November","December"];const months=currentLanguage==="en"?monthsEn:monthsSi;return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()} · ${String(date.getHours()).padStart(2,"0")}:${String(date.getMinutes()).padStart(2,"0")}`;}
async function checkAdmin(user){
  const checkId=++authCheckId;
  activeUser=user||null;
  if(!user){showState("login");showMessage("loginMessage","");return;}
  showState("login");
  showMessage("loginMessage","පරිපාලක අවසරය පරීක්ෂා කරමින්...");
  try{
    const {data,error}=await client.rpc("current_user_is_admin");
    if(checkId!==authCheckId)return;
    if(error)throw error;
    if(data!==true){showState("denied");return;}
    $("adminIdentity").textContent=user.email||"";
    showState("dashboard");
    await loadPending();
    await loadReports();
  }catch(error){
    if(checkId===authCheckId)showMessage("loginMessage","අවසරය පරීක්ෂා කිරීමට නොහැකි වුණා. නැවත උත්සාහ කරන්න.");
    console.error("Admin authorization check failed:",error);
  }
}
async function loadPending(){
  showMessage("dashboardMessage","");
  $("pendingList").innerHTML="";
  $("emptyPending").hidden=true;
  const {data,error}=await client.from("listings")
    .select("id,title,description,price,category,district,city,contact_phone,image_path,created_at")
    .eq("status","pending").order("created_at",{ascending:true}).limit(100);
  if(error){
    showMessage("dashboardMessage","දැන්වීම් ලබාගැනීමට නොහැකි වුණා. නැවත පූරණය කරන්න.");
    console.error("Pending listings load failed:",error);return;
  }
  if(!data.length){$("emptyPending").hidden=false;return;}
  $("pendingList").innerHTML=data.map(item=>{
    const imageUrl=item.image_path?client.storage.from("listing-images").getPublicUrl(item.image_path).data.publicUrl:"";
    const image=imageUrl?`<img class="pending-image" src="${escapeHtml(imageUrl)}" alt="${escapeHtml(item.title)}" loading="lazy">`:"";
    return `<article class="listing" data-listing-id="${escapeHtml(item.id)}">
    ${image}
    <h3>${escapeHtml(item.title)}</h3>
    <div class="listing-price">Rs. ${new Intl.NumberFormat("en-LK").format(Number(item.price))}</div>
    <div class="listing-meta"><span>${escapeHtml(item.category)}</span><span>${escapeHtml(item.district)} · ${escapeHtml(item.city)}</span><span>${escapeHtml(formatDate(item.created_at))}</span></div>
    <p class="listing-description">${escapeHtml(item.description)}</p>
    <p class="listing-contact"><span>දුරකථන:</span> ${escapeHtml(item.contact_phone)}</p>
    <div class="listing-actions">
      <button class="button" type="button" data-status="active">අනුමත කරන්න</button>
      <button class="button reject" type="button" data-status="rejected">ප්‍රතික්ෂේප කරන්න</button>
    </div>
  </article>`;
  }).join("");
}
const reportReasons={scam:"වංචාවක් / සැක සහිත ක්‍රියාවක්",misleading:"නොමඟ යවන තොරතුරු",prohibited:"අවසර නොලත් භාණ්ඩයක්",duplicate:"නැවත පළ කළ දැන්වීම",inappropriate:"නුසුදුසු අන්තර්ගතය",wrong_contact:"වැරදි සම්බන්ධතා තොරතුරු",other:"වෙනත්"};
const reportStatuses={open:"විවෘතයි",reviewed:"පරීක්ෂා කළා",actioned:"ක්‍රියාමාර්ග ගත්තා",dismissed:"ප්‍රතික්ෂේප කළා"};
async function loadReports(){
 showMessage("reportsMessage","");
 $("reportsList").innerHTML="";$("emptyReports").hidden=true;
 const {data,error}=await client.from("listing_reports")
  .select("id,listing_id,reporter_id,reason,details,status,admin_note,created_at,listings(title,price,district,city)")
  .eq("status","open").order("created_at",{ascending:false}).limit(100);
 if(error){showMessage("reportsMessage","වාර්තා ලබාගැනීමට නොහැකි වුණා.");console.error("Reports load failed:",error);return;}
 if(!data.length){$("emptyReports").hidden=false;return;}
 $("reportsList").innerHTML=data.map(r=>{
  const l=r.listings||{};
  return `<article class="listing report-card" data-report-id="${escapeHtml(r.id)}" data-listing-id="${escapeHtml(r.listing_id)}">
   <div class="report-topline"><strong>${escapeHtml(l.title||"දැන්වීම")}</strong><span class="report-status">${escapeHtml(reportStatuses[r.status]||r.status)}</span></div>
   <div class="listing-meta"><span><span>හේතුව:</span> ${escapeHtml(reportReasons[r.reason]||r.reason)}</span><span><span>මිල:</span> Rs. ${new Intl.NumberFormat("en-LK").format(Number(l.price||0))}</span><span>${escapeHtml(l.district||"")} · ${escapeHtml(l.city||"")}</span><span>${escapeHtml(formatDate(r.created_at))}</span></div>
   <p class="listing-description">${escapeHtml(r.details||"අමතර විස්තර නැහැ.")}</p>
   <label class="report-note-label">Admin සටහන<textarea data-report-note rows="2" maxlength="1000">${escapeHtml(r.admin_note||"")}</textarea></label>
   <div class="listing-actions report-actions">
    <button class="button secondary" type="button" data-report-action="reviewed">පරීක්ෂා කළා ලෙස සලකුණු කරන්න</button>
    <button class="button reject" type="button" data-report-action="dismissed">වාර්තාව ඉවත දමන්න</button>
    <button class="button remove-listing" type="button" data-report-action="actioned">දැන්වීම ඉවත් කරන්න</button>
   </div>
  </article>`;
 }).join("");
}
async function handleReportAction(reportId,listingId,action,card,button){
 if(busy)return;busy=true;button.disabled=true;
 showMessage("reportsMessage","වාර්තාව යාවත්කාලීන කරමින්...");
 try{
  const note=card.querySelector("[data-report-note]").value.trim();
  if(action==="actioned"){
   const {error:listingError}=await client.from("listings").update({status:"rejected",updated_at:new Date().toISOString()}).eq("id",listingId);
   if(listingError)throw listingError;
  }
  const {data,error}=await client.from("listing_reports").update({
   status:action,admin_note:note,reviewed_by:activeUser.id,reviewed_at:new Date().toISOString()
  }).eq("id",reportId).select("id").maybeSingle();
  if(error)throw error;if(!data)throw new Error("Report was not updated.");
  showMessage("reportsMessage",action==="actioned"?"දැන්වීම ඉවත් කර වාර්තාව සටහන් කළා.":"වාර්තාව යාවත්කාලීන කළා.");
  await loadReports();await loadPending();
 }catch(error){
  console.error("Report moderation failed:",error);
  showMessage("reportsMessage","වාර්තාව යාවත්කාලීන කළ නොහැකි වුණා. නැවත උත්සාහ කරන්න.");
  button.disabled=false;
 }finally{busy=false;}
}
async function moderateListing(id,status,button){
  if(busy)return;
  busy=true;button.disabled=true;
  showMessage("dashboardMessage","වෙනස්කම සුරැකෙමින්...");
  try{
    const {data,error}=await client.from("listings")
      .update({status}).eq("id",id).eq("status","pending").select("id").maybeSingle();
    if(error)throw error;
    if(!data)throw new Error("Listing was not updated; it may have changed or access was denied.");
    showMessage("dashboardMessage",status==="active"?"දැන්වීම අනුමත කළා.":"දැන්වීම ප්‍රතික්ෂේප කළා.");
    await loadPending();
  }catch(error){
    console.error("Listing moderation failed:",error);
    showMessage("dashboardMessage","දැන්වීම යාවත්කාලීන කළ නොහැකි වුණා. නැවත උත්සාහ කරන්න.");
    button.disabled=false;
  }finally{busy=false;}
}
$("adminLoginForm").addEventListener("submit",async event=>{
  event.preventDefault();
  if(!client){showMessage("loginMessage","Supabase සම්බන්ධතාවය සූදානම් නැහැ.");return;}
  $("loginButton").disabled=true;
  showMessage("loginMessage","පිවිසෙමින්...");
  try{
    const {data,error}=await client.auth.signInWithPassword({
      email:$("adminEmail").value.trim(),
      password:$("adminPassword").value
    });
    if(error)throw error;
    await checkAdmin(data.user);
  }catch(error){
    console.error("Admin sign-in failed:",error);
    showMessage("loginMessage","පිවිසීමට නොහැකි වුණා. Email සහ Password පරීක්ෂා කරන්න.");
  }finally{$("loginButton").disabled=false;}
});
$("reportsList").addEventListener("click",event=>{
 const button=event.target.closest("button[data-report-action]");if(!button)return;
 const card=button.closest("[data-report-id]");if(card)handleReportAction(card.dataset.reportId,card.dataset.listingId,button.dataset.reportAction,card,button);
});
$("pendingList").addEventListener("click",event=>{
  const button=event.target.closest("button[data-status]");
  if(!button)return;
  const card=button.closest("[data-listing-id]");
  if(card)moderateListing(card.dataset.listingId,button.dataset.status,button);
});
$("refreshButton").addEventListener("click",loadPending);
$("refreshReportsButton").addEventListener("click",loadReports);
async function signOut(){
  if(client)await client.auth.signOut();
  activeUser=null;showState("login");
  showMessage("loginMessage","ඔබ ගිණුමෙන් පිටවුණා.");
}
$("logoutButton").addEventListener("click",signOut);
$("deniedLogout").addEventListener("click",signOut);
$("year").textContent=new Date().getFullYear();
if(client){
  client.auth.getSession().then(({data,error})=>{
    if(error){showMessage("loginMessage","ගිණුම් තත්ත්වය පරීක්ෂා කිරීමට නොහැකි වුණා.");return;}
    checkAdmin(data.session?.user||null);
  });
  client.auth.onAuthStateChange((_event,session)=>{setTimeout(()=>checkAdmin(session?.user||null),0);});
}else{
  showState("login");
  showMessage("loginMessage","Supabase SDK හෝ configuration එක සොයාගත නොහැක.");
}
