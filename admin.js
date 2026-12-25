const config=window.LANKA_MARKET_SUPABASE;
const client=window.supabase&&config?window.supabase.createClient(config.url,config.publishableKey):null;
const $=id=>document.getElementById(id);
let activeUser=null,loading=false,authCheckId=0;
function escapeHtml(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function showMessage(id,message){$(id).textContent=message||"";}
function showState(state){
  $("loginPanel").hidden=state!=="login";
  $("dashboard").hidden=state!=="dashboard";
  $("accessDenied").hidden=state!=="denied";
}
async function checkAdmin(user){
  const checkId=++authCheckId;
  activeUser=user||null;
  if(!user){showState("login");return;}
  showState("login");
  showMessage("loginMessage","පරිපාලක අවසරය පරීක්ෂා කරමින්...");
  try{
    const {data,error}=await client.rpc("is_current_user_admin");
    if(checkId!==authCheckId)return;
    if(error)throw error;
    if(data!==true){showState("denied");return;}
    $("adminIdentity").textContent=user.email||"";
    showState("dashboard");
    await loadPending();
  }catch(err){
    if(checkId===authCheckId)showMessage("loginMessage","අවසරය පරීක්ෂා කිරීමට නොහැකි වුණා. නැවත උත්සාහ කරන්න.");
    console.error("Admin authorization check failed:",err);
  }
}
