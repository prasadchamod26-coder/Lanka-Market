const config=window.LANKA_MARKET_SUPABASE;
const client=window.supabase&&config?window.supabase.createClient(config.url,config.publishableKey):null;
const $=id=>document.getElementById(id);
let activeUser=null,authCheckId=0,busy=false,currentLanguage=window.lankaUiLanguage?window.lankaUiLanguage():"si";
function setAdminLanguage(language){currentLanguage=language;document.documentElement.lang=language;if(window.lankaTranslateUi)window.lankaTranslateUi(language);$("adminLanguageToggle").textContent=language==="si"?"EN":"සිං";const labels=language==="si"?{heading:"විකුණුම්කරුගේ අනන්‍යතාව පරීක්ෂා කිරීම",intro:"ලේඛන ඉහළ කොටසින් පරීක්ෂා කර අනුමත කරන්න. මෙතැනින් අවශ්‍ය නම් තහවුරු කිරීම ඉවත් කරන්න.",refresh:"නැවත පූරණය",empty:"පැතිකඩ කිසිවක් හමු වුණේ නැහැ."}:{heading:"Seller identity checks",intro:"Review and approve submitted documents in the section above. Remove verification here if needed.",refresh:"Refresh",empty:"No seller profiles found."};if($("documentRequestsHeading"))$("documentRequestsHeading").textContent=language==="si"?"ලැබුණු අනන්‍යතා ලේඛන":"Submitted identity documents";if($("documentRequestsIntro"))$("documentRequestsIntro").textContent=language==="si"?"විකුණුම්කරුවන් එවූ ලේඛන මෙහි ආරක්ෂිතව පරීක්ෂා කරන්න. ලේඛන Public වෙන්නේ නැහැ.":"Securely review seller-submitted documents here. Documents are not public.";if($("refreshDocumentRequestsButton"))$("refreshDocumentRequestsButton").textContent=language==="si"?"ආයෙත් බලන්න":"Refresh";if($("emptyDocumentRequests"))$("emptyDocumentRequests").textContent=language==="si"?"දැනට පරීක්ෂා කිරීමට ලේඛන නැහැ.":"No documents waiting for review.";if($("sellerVerificationHeading"))$("sellerVerificationHeading").textContent=labels.heading;if($("sellerVerificationIntro"))$("sellerVerificationIntro").textContent=labels.intro;if($("refreshSellersButton"))$("refreshSellersButton").textContent=labels.refresh;if($("emptySellers"))$("emptySellers").textContent=labels.empty;}
$("adminLanguageToggle").addEventListener("click",()=>{setAdminLanguage(currentLanguage==="si"?"en":"si");if(activeUser){loadDocumentRequests();loadSellers();}});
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
    await loadDocumentRequests();
    await loadSellers();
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
async function loadDocumentRequests(){
 showMessage("documentRequestsMessage","");
 $("documentRequestsList").innerHTML="";
 $("emptyDocumentRequests").hidden=true;
 const {data:requests,error}=await client.from("seller_verification_requests")
  .select("id,seller_id,document_type,storage_paths,status,submitted_at,reviewed_at,admin_note,documents_deleted_at")
  .order("submitted_at",{ascending:false}).limit(100);
 if(error){showMessage("documentRequestsMessage",currentLanguage==="si"?"ලේඛන ලබාගැනීමට නොහැකි වුණා.":"Could not load document requests.");console.error("Document requests load failed:",error);return;}
 if(!requests||!requests.length){$("emptyDocumentRequests").hidden=false;return;}
 const sellerIds=[...new Set(requests.map(item=>item.seller_id))];
 const {data:profiles,error:profileError}=await client.from("profiles").select("id,display_name,phone,district,city").in("id",sellerIds);
 if(profileError)console.error("Verification seller profiles load failed:",profileError);
 const profileMap=new Map((profiles||[]).map(item=>[item.id,item]));
 const cards=await Promise.all(requests.map(async request=>{
  const seller=profileMap.get(request.seller_id)||{};
  const paths=Array.isArray(request.storage_paths)?request.storage_paths:[];
  const links=[];
  for(let i=0;i<paths.length;i++){
   const {data,error}=await client.storage.from("seller-verification-documents").createSignedUrl(paths[i],300);
   if(!error&&data?.signedUrl)links.push('<a class="document-file-link" href="'+escapeHtml(data.signedUrl)+'" target="_blank" rel="noopener noreferrer">'+(currentLanguage==="si"?"ලේඛනය":"Document")+' '+(i+1)+' · '+(paths[i].toLowerCase().endsWith(".pdf")?"PDF":"Image")+'</a>');
  }
  const typeLabels={nic:currentLanguage==="si"?"ජාතික හැඳුනුම්පත":"National ID",passport:currentLanguage==="si"?"විදේශ ගමන් බලපත්‍රය":"Passport",driving_license:currentLanguage==="si"?"රියදුරු බලපත්‍රය":"Driving licence"};
  const statusLabels={pending:currentLanguage==="si"?"පරීක්ෂාවට නියමිතයි":"Pending",approved:currentLanguage==="si"?"අනුමතයි":"Approved",rejected:currentLanguage==="si"?"ප්‍රතික්ෂේප කළා":"Rejected"};
  let card='<article class="listing document-request-card" data-document-request-id="'+escapeHtml(request.id)+'">';
  card+='<div class="report-topline"><strong>'+escapeHtml(seller.display_name||"Seller")+'</strong><span class="report-status '+(request.status==="pending"?"unverified-status":"verified-status")+'">'+(statusLabels[request.status]||request.status)+'</span></div>';
  card+='<div class="listing-meta"><span>'+escapeHtml(seller.phone||"—")+'</span><span>'+escapeHtml([seller.city,seller.district].filter(Boolean).join(" · ")||"—")+'</span><span>'+escapeHtml(typeLabels[request.document_type]||request.document_type)+'</span><span>'+escapeHtml(currentLanguage==="si"?"යැවූ දිනය: ":"Submitted: ")+escapeHtml(formatDate(request.submitted_at))+'</span></div>';
  card+='<div class="document-file-list">'+(links.length?links.join(""):(currentLanguage==="si"?"ලේඛන ගොනු නැහැ / මකා දමා ඇත.":"No document files / files deleted."))+'</div>';
  if(request.status==="pending"){
   card+='<label class="report-note-label">'+(currentLanguage==="si"?"පරීක්ෂා කිරීමේ සටහන (හැඳුනුම් අංක ලියන්න එපා)":"Review note (do not enter ID numbers)")+'<textarea data-document-note maxlength="500" placeholder="'+(currentLanguage==="si"?"ලේඛන පරීක්ෂා කළ ආකාරය කෙටියෙන් ලියන්න...":"Briefly explain the document review...")+'"></textarea></label>';
   card+='<div class="listing-actions"><button class="button" type="button" data-document-action="approve">'+(currentLanguage==="si"?"අනුමත කර තහවුරු කරන්න":"Approve & verify")+'</button><button class="button reject" type="button" data-document-action="reject">'+(currentLanguage==="si"?"ප්‍රතික්ෂේප කරන්න":"Reject")+'</button></div>';
  }else{
   card+='<div class="listing-meta"><span>'+escapeHtml(currentLanguage==="si"?"පරීක්ෂා කළ සටහන: ":"Admin note: ")+escapeHtml(request.admin_note||"—")+'</span></div>';
   if(paths.length)card+='<div class="listing-actions"><button class="button reject" type="button" data-document-action="delete">'+(currentLanguage==="si"?"පරීක්ෂා කළ ලේඛන මකා දමන්න":"Delete reviewed documents")+'</button></div>';
   else card+='<p class="verification-deleted-note">'+(currentLanguage==="si"?"ලේඛන මකා දමා ඇත.":"Documents deleted.")+'</p>';
  }
  return card+'</article>';
 }));
 $("documentRequestsList").innerHTML=cards.join("");
}
async function handleDocumentRequestAction(card,action,button){
 if(busy)return;
 const requestId=card.dataset.documentRequestId;
 if(action==="delete"){
  if(!window.confirm(currentLanguage==="si"?"මෙම පරීක්ෂා කළ ලේඛන ස්ථිරවම මකා දමන්නද?":"Permanently delete these reviewed documents?"))return;
  busy=true;button.disabled=true;
  try{
   const {data:request,error:loadError}=await client.from("seller_verification_requests").select("storage_paths,status").eq("id",requestId).single();
   if(loadError)throw loadError;
   if(request.status==="pending")throw new Error("Cannot delete pending documents.");
   const paths=request.storage_paths||[];
   if(paths.length){const {error:removeError}=await client.storage.from("seller-verification-documents").remove(paths);if(removeError)throw removeError;}
   const {error:updateError}=await client.from("seller_verification_requests").update({storage_paths:[],documents_deleted_at:new Date().toISOString()}).eq("id",requestId);
   if(updateError)throw updateError;
   await loadDocumentRequests();
  }catch(error){console.error("Reviewed document deletion failed:",error);showMessage("documentRequestsMessage",currentLanguage==="si"?"ලේඛන මකා දැමීමට නොහැකි වුණා.":"Could not delete documents.");button.disabled=false;}
  finally{busy=false;}
  return;
 }
 const note=card.querySelector("[data-document-note]")?.value.trim()||"";
 if(note.length<5||note.length>500){showMessage("documentRequestsMessage",currentLanguage==="si"?"අවම අකුරු 5ක් සහිත පරීක්ෂා කිරීමේ සටහනක් ඇතුළත් කරන්න.":"Enter a review note between 5 and 500 characters.");return;}
 busy=true;button.disabled=true;
 try{
  const {data,error}=await client.rpc("admin_review_seller_document_request",{target_request_id:requestId,approve_request:action==="approve",review_note:note});
  if(error)throw error;if(data!==true)throw new Error("Review was not confirmed.");
  showMessage("documentRequestsMessage",action==="approve"?(currentLanguage==="si"?"ලේඛන අනුමත කර විකුණුම්කරු තහවුරු කළා.":"Documents approved and seller verified."):(currentLanguage==="si"?"ලේඛන ප්‍රතික්ෂේප කළා.":"Documents rejected."));
  await loadDocumentRequests();await loadSellers();
 }catch(error){console.error("Document review failed:",error);showMessage("documentRequestsMessage",currentLanguage==="si"?"පරීක්ෂාව සුරැකීමට නොහැකි වුණා. නැවත උත්සාහ කරන්න.":"Could not save the review. Please try again.");button.disabled=false;}
 finally{busy=false;}
}
async function loadSellers(){
 showMessage("sellersMessage","");
 $("sellerVerificationList").innerHTML="";
 $("emptySellers").hidden=true;
 const {data,error}=await client.from("profiles")
  .select("id,display_name,phone,district,city,created_at,identity_verified,identity_verified_at")
  .order("created_at",{ascending:false}).limit(100);
 if(error){showMessage("sellersMessage",currentLanguage==="si"?"විකුණුම්කරුගේ තොරතුරු ලබාගැනීමට නොහැකි වුණා.":"Could not load seller profiles.");console.error("Seller profiles load failed:",error);return;}
 if(!data||!data.length){$("emptySellers").hidden=false;return;}
 $("sellerVerificationList").innerHTML=data.map(profile=>{
  const verified=profile.identity_verified===true;
  const location=[profile.city,profile.district].filter(Boolean).join(" · ");
  const status=verified?(currentLanguage==="si"?"තහවුරු කර ඇත":"Verified"):(currentLanguage==="si"?"තහවුරු කර නැත":"Not verified");
  const verifiedDate=profile.identity_verified_at?formatDate(profile.identity_verified_at):"";
  return `<article class="listing seller-verification-card" data-seller-id="${escapeHtml(profile.id)}">
   <div class="report-topline"><strong>${escapeHtml(profile.display_name||"Seller")}</strong><span class="report-status ${verified?"verified-status":"unverified-status"}">${status}</span></div>
   <div class="listing-meta"><span>${escapeHtml(profile.phone|| (currentLanguage==="si"?"දුරකථන අංකයක් නැහැ":"No phone number"))}</span><span>${escapeHtml(location||"—")}</span><span>${escapeHtml(currentLanguage==="si"?"පැතිකඩ සෑදූ දිනය: ":"Profile created: ")}${escapeHtml(formatDate(profile.created_at))}</span>${verifiedDate?`<span>${escapeHtml(currentLanguage==="si"?"තහවුරු කළ දිනය: ":"Verified: ")}${escapeHtml(verifiedDate)}</span>`:""}</div>
   <label class="report-note-label">${currentLanguage==="si"?"පරීක්ෂා කිරීමේ සටහන (පුද්ගලික හැඳුනුම් අංක ඇතුළත් නොකරන්න)":"Review note (do not enter personal ID numbers)"}<textarea data-verification-note rows="2" maxlength="500" placeholder="${currentLanguage==="si"?"ලේඛන පරීක්ෂා කළ ආකාරය කෙටියෙන් සටහන් කරන්න...":"Briefly record how the documents were checked..."}"></textarea></label>
   <div class="listing-actions">
    ${verified?`<button class="button reject" type="button" data-verification-action="unverify">${currentLanguage==="si"?"තහවුරු කිරීම ඉවත් කරන්න":"Remove verification"}</button>`:`<span class="verification-pending-hint">${currentLanguage==="si"?"ලේඛන ඉහළින් ඇති කොටසට යැවූ පසු පරීක්ෂා කරන්න.":"Review submitted documents in the section above."}</span>`}
   </div>
  </article>`;
 }).join("");
}
async function setSellerVerification(card,action,button){
 if(busy)return;
 const note=card.querySelector("[data-verification-note]").value.trim();
 if(action==="verify"&&note.length<5){showMessage("sellersMessage",currentLanguage==="si"?"තහවුරු කිරීමට පෙර ලේඛන පරීක්ෂා කළ ආකාරය සටහන් කරන්න.":"Add a short note describing how the documents were checked.");return;}
 if(note.length>500){showMessage("sellersMessage",currentLanguage==="si"?"සටහන අක්ෂර 500කට අඩු විය යුතුයි.":"The note must be 500 characters or fewer.");return;}
 busy=true;button.disabled=true;
 showMessage("sellersMessage",currentLanguage==="si"?"වෙනස්කම සුරකිමින්...":"Saving verification status...");
 try{
  const {data,error}=await client.rpc("admin_set_seller_verification",{
   target_user_id:card.dataset.sellerId,
   mark_verified:action==="verify",
   review_note:note
  });
  if(error)throw error;
  if(data!==true)throw new Error("Verification update was not confirmed.");
  showMessage("sellersMessage",action==="verify"?(currentLanguage==="si"?"විකුණුම්කරු තහවුරු කළා.":"Seller marked as verified."):(currentLanguage==="si"?"තහවුරු කිරීම ඉවත් කළා.":"Verification removed."));
  await loadSellers();
 }catch(error){
  console.error("Seller verification update failed:",error);
  showMessage("sellersMessage",currentLanguage==="si"?"තහවුරු කිරීම යාවත්කාලීන කළ නොහැකි වුණා. අවසර සහ දත්ත පරීක්ෂා කරන්න.":"Could not update verification. Check permissions and try again.");
  button.disabled=false;
 }finally{busy=false;}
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
$("sellerVerificationList").addEventListener("click",event=>{
 const button=event.target.closest("button[data-verification-action]");if(!button)return;
 const card=button.closest("[data-seller-id]");if(card)setSellerVerification(card,button.dataset.verificationAction,button);
});
$("refreshSellersButton").addEventListener("click",loadSellers);
$("refreshDocumentRequestsButton").addEventListener("click",loadDocumentRequests);
$("documentRequestsList").addEventListener("click",event=>{const button=event.target.closest("button[data-document-action]");if(!button)return;const card=button.closest("[data-document-request-id]");if(card)handleDocumentRequestAction(card,button.dataset.documentAction,button);});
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
