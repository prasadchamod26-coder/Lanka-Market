const sampleListings = [
  {id:"sample-1",title:"Toyota Aqua 2015 — හොඳ තත්ත්වයේ",price:6850000,category:"vehicles",district:"Colombo",place:"Nugegoda",icon:"🚗",time:"අද",sample:true},
  {id:"sample-2",title:"පර්චස් 10ක ඉඩම — ප්‍රධාන මාර්ගයට ආසන්නව",price:1850000,category:"property",district:"Hambantota",place:"Beliatta",icon:"🌳",time:"ඊයේ",sample:true},
  {id:"sample-3",title:"Samsung Galaxy A55 5G — 256GB",price:89500,category:"electronics",district:"Gampaha",place:"Kadawatha",icon:"📱",time:"දින 2කට පෙර",sample:true},
  {id:"sample-4",title:"නවීන Sofa set එකක් — හොඳ තත්ත්වයේ",price:125000,category:"home",district:"Galle",place:"Galle",icon:"🛋️",time:"දින 2කට පෙර",sample:true},
  {id:"sample-5",title:"අලුත්ම කාන්තා Handbag එක",price:4500,category:"fashion",district:"Kandy",place:"Kandy",icon:"👜",time:"දින 3කට පෙර",sample:true},
  {id:"sample-6",title:"අත් ට්‍රැක්ටරය — කෘෂිකාර්මික වැඩ සඳහා",price:235000,category:"agriculture",district:"Matara",place:"Akuressa",icon:"🚜",time:"දින 3කට පෙර",sample:true},
  {id:"sample-7",title:"HP Laptop — Core i5, 8GB RAM",price:145000,category:"electronics",district:"Colombo",place:"Maharagama",icon:"💻",time:"දින 4කට පෙර",sample:true},
  {id:"sample-8",title:"කුඩා නිවසක් සමඟ පර්චස් 12ක ඉඩම",price:9750000,category:"property",district:"Hambantota",place:"Walasmulla",icon:"🏡",time:"දින 5කට පෙර",sample:true}
];

const SUBCATEGORY_OPTIONS={
property:[["land","ඉඩම්","Land"],["house","නිවාස","Houses"],["apartment","මහල් නිවාස","Apartments"],["rooms","කාමර","Rooms"],["rent_house","කුලී නිවාස","Houses for rent"],["commercial","වාණිජ දේපළ","Commercial property"],["agricultural_land","වගා ඉඩම්","Agricultural land"],["holiday","නිවාඩු නිවාස","Holiday homes"],["other","වෙනත්","Other"]],
vehicles:[["cars","කාර්","Cars"],["motorcycles","මෝටර්සයිකල්","Motorcycles"],["three_wheelers","ත්‍රිරෝද රථ","Three-wheelers"],["vans","වෑන්","Vans"],["buses","බස්","Buses"],["lorries","ලොරි","Lorries"],["bicycles","බයිසිකල්","Bicycles"],["tractors","ට්‍රැක්ටර්","Tractors"],["heavy_vehicles","බර වාහන","Heavy vehicles"],["boats","බෝට්ටු","Boats"],["vehicle_parts","වාහන අමතර කොටස්","Vehicle parts"],["other","වෙනත්","Other"]],
electronics:[["phones","දුරකථන","Mobile phones"],["televisions","රූපවාහිනී","Televisions"],["radios","රේඩියෝ","Radios"],["laptops","ලැප්ටොප්","Laptops"],["computers","ඩෙස්ක්ටොප් පරිගණක","Desktop computers"],["tablets","ටැබ්ලට්","Tablets"],["cameras","කැමරා","Cameras"],["audio","ශබ්ද උපකරණ","Audio equipment"],["gaming","Gaming උපකරණ","Gaming equipment"],["printers","ප්‍රින්ටර්","Printers"],["accessories","ඉලෙක්ට්‍රොනික උපාංග","Electronic accessories"],["other","වෙනත්","Other"]],
home:[["furniture","ගෘහ භාණ්ඩ","Furniture"],["refrigerators","ශීතකරණ","Refrigerators"],["washing_machines","රෙදි සෝදන යන්ත්‍ර","Washing machines"],["cookers","ගෑස් ලිප් හා උදුන්","Cookers and stoves"],["air_conditioners","වායු සමීකරණ","Air conditioners"],["fans","විදුලි පංකා","Fans"],["kitchen","මුළුතැන්ගෙයි උපකරණ","Kitchen appliances"],["bedding","ඇඳ ඇතිරිලි හා මෙට්ට","Bedding and mattresses"],["decor","ගෘහ අලංකරණ","Home decor"],["lighting","විදුලි පහන්","Lighting"],["tools","ගෘහස්ථ මෙවලම්","Home tools"],["other","වෙනත්","Other"]],
fashion:[["mens_clothing","පිරිමි ඇඳුම්","Men's clothing"],["womens_clothing","කාන්තා ඇඳුම්","Women's clothing"],["kids_clothing","ළමා ඇඳුම්","Kids' clothing"],["shoes","සපත්තු හා පාවහන්","Shoes and footwear"],["bags","බෑග්","Bags"],["watches","ඔරලෝසු","Watches"],["jewellery","ආභරණ","Jewellery"],["beauty","රූපලාවණ්‍ය භාණ්ඩ","Beauty products"],["accessories","විලාසිතා උපාංග","Fashion accessories"],["other","වෙනත්","Other"]],
agriculture:[["tractors","ට්‍රැක්ටර්","Tractors"],["machinery","කෘෂි යන්ත්‍රෝපකරණ","Agricultural machinery"],["tools","ගොවි උපකරණ","Farm tools"],["seeds","බීජ","Seeds"],["fertilizer","පොහොර","Fertilizer"],["agrochemicals","කෘෂි රසායන","Agrochemicals"],["plants","පැළ හා පැළෑටි","Plants and seedlings"],["livestock","ගොවිපළ සතුන්","Livestock"],["poultry","කුකුළු පාලනය","Poultry"],["animal_feed","සත්ව ආහාර","Animal feed"],["produce","කෘෂි නිෂ්පාදන","Farm produce"],["irrigation","ජල සම්පාදන උපකරණ","Irrigation equipment"],["other","වෙනත්","Other"]],
other:[["services","සේවා","Services"],["jobs","රැකියා","Jobs"],["education","අධ්‍යාපන","Education"],["sports","ක්‍රීඩා භාණ්ඩ","Sports equipment"],["musical","සංගීත භාණ්ඩ","Musical instruments"],["pets","සුරතල් සතුන්","Pets"],["books","පොත්","Books"],["business","ව්‍යාපාර","Businesses"],["other","වෙනත්","Other"]]
};
function updateSubcategorySelect(category,selectId,selectedValue=""){
 const select=$(selectId);if(!select)return;
 const options=SUBCATEGORY_OPTIONS[category]||SUBCATEGORY_OPTIONS.other;
 const prompt=currentLanguage==="si"?"අනුවර්ගයක් තෝරන්න":"Choose a subcategory";
 select.innerHTML='<option value="">'+prompt+'</option>'+options.map(([value,si,en])=>'<option value="'+value+'">'+(currentLanguage==="si"?si:en)+'</option>').join("");
 select.value=options.some(option=>option[0]===selectedValue)?selectedValue:"";
}
function subcategoryLabel(category,subcategory){
 const option=(SUBCATEGORY_OPTIONS[category]||[]).find(item=>item[0]===subcategory);
 return option?(currentLanguage==="si"?option[1]:option[2]):"";
}

const translations = {
  si:{mainCategoryLabel:"ප්‍රධාන වර්ගය",navCategories:"කාණ්ඩ",navExplore:"දැන්වීම් බලන්න",navHow:"භාවිතා කරන හැටි",postAd:"+ දැන්වීමක් පළ කරන්න",heroEyebrow:"ශ්‍රී ලංකාව පුරා මිලදී ගන්න • විකුණන්න",heroTitle:'ඔබට අවශ්‍ය දේ<br><span>එකම තැනකින්.</span>',heroText:"වාහන, ඉඩම්, ඉලෙක්ට්‍රොනික උපකරණ සහ තවත් බොහෝ දේ — සරලව සොයාගන්න.",searchLabel:"සොයන්න",searchPlaceholder:"ඔබ සොයන්නේ කුමක්ද?",districtLabel:"දිස්ත්‍රික්කය",allSriLanka:"මුළු ශ්‍රී ලංකාවම",searchButton:"සොයන්න",freeNote:"දැන්වීම් පළ කිරීම නොමිලේ",browseEyebrow:"සොයාගන්න",categoryTitle:"ප්‍රධාන කාණ්ඩ",allListings:"සියලුම දැන්වීම් →",catAll:"සියල්ල",catProperty:"ඉඩම් හා දේපළ",catVehicles:"වාහන",catElectronics:"ඉලෙක්ට්‍රොනික",catHome:"ගෘහ භාණ්ඩ",catFashion:"ඇඳුම් හා විලාසිතා",catAgriculture:"කෘෂිකර්ම",catOther:"වෙනත්",freshEyebrow:"වෙළඳපොළ",latestTitle:"අලුත්ම දැන්වීම්",sortLabel:"පිළිවෙළ",sortNewest:"අලුත්ම පළකිරීම්",sortLow:"අඩුම මිල",sortHigh:"වැඩිම මිල",minPriceLabel:"අවම මිල (රු.)",maxPriceLabel:"උපරිම මිල (රු.)",listingTypeLabel:"දැන්වීම් වර්ගය",listingTypeAll:"සියල්ල",listingTypeReal:"සැබෑ දැන්වීම්",listingTypeSample:"උදාහරණ පමණක්",emptyTitle:"දැන්වීම් හමු වුණේ නැහැ",emptyText:"වෙනත් වචනයක් හෝ කාණ්ඩයක් භාවිතා කර සොයන්න.",resetButton:"සියල්ල පෙන්වන්න",demoDisclaimer:"මෙහි දැක්වෙන්නේ වෙබ් අඩවියේ ආකෘතිය පෙන්වීමට එක් කළ උදාහරණ දැන්වීම් පමණි.",simpleEyebrow:"සරලයි • පහසුයි",howTitle:"Lanka Market භාවිතා කරන්නේ මෙහෙමයි",stepOneTitle:"සොයන්න",stepOneText:"ඔබට අවශ්‍ය භාණ්ඩය හෝ සේවාව සොයාගන්න.",stepTwoTitle:"තොරතුරු බලන්න",stepTwoText:"දැන්වීමේ විස්තර සහ ස්ථානය පරීක්ෂා කරන්න.",stepThreeTitle:"විකුණුම්කරු අමතන්න",stepThreeText:"විකුණුම්කරු සමඟ සෘජුව සම්බන්ධ වන්න.",footerTag:"ශ්‍රී ලංකාවේ වෙළඳපොළ",footerRights:"සියලු හිමිකම් ඇවිරිණි.",footerNote:"ආරක්ෂිතව ගනුදෙනු කරන්න.",safetyGuideButton:"ගනුදෙනු ආරක්ෂාව",safetyGuideTitle:"ආරක්ෂිතව ගනුදෙනු කරමු",safetyGuideIntro:"LankaMarket යනු ගැනුම්කරුවන් සහ විකුණුම්කරුවන් සම්බන්ධ කරන වේදිකාවකි. සෑම ගනුදෙනුවක්ම ඔබම පරීක්ෂා කර තීරණය කරන්න.",safetyBuyerHeading:"ගැනුම්කරුවන් සඳහා",safetyBuyer1:"භාණ්ඩය, ලේඛන සහ හිමිකම හැකි නම් මුහුණට මුහුණ පරීක්ෂා කරන්න.",safetyBuyer2:"භාණ්ඩය නොදැක හෝ විකුණුම්කරු තහවුරු නොකර මුදල් අත්තිකාරම් ලෙස යවන්න එපා.",safetyBuyer3:"හැකි නම් ආරක්ෂිත, මහජන ස්ථානයක හමුවී භාණ්ඩය පරීක්ෂා කිරීමෙන් පසු ගෙවන්න.",safetyBuyer4:"OTP, මුරපද, බැංකු PIN හෝ කාඩ්පත් රහස් අංක කිසිවෙකුට ලබා නොදෙන්න.",safetySellerHeading:"විකුණුම්කරුවන් සඳහා",safetySeller1:"නිවැරදි විස්තර, සැබෑ ඡායාරූප සහ ඔබට අයිති හෝ විකිණීමට බලය ඇති භාණ්ඩ පමණක් පළ කරන්න.",safetySeller2:"ගෙවීම ඔබගේ බැංකු හෝ මුදල් ගිණුමේ සෘජුව තහවුරු වන තුරු භාණ්ඩය භාර නොදෙන්න.",safetySeller3:"ගෙවීම් තහවුරු කරන ව්‍යාජ SMS, ඊමේල් හෝ screenshot මත විශ්වාසය නොතබන්න.",safetyReportHeading:"සැකයක් තිබේ නම්",safetyReportText:"දැන්වීමේ 'වාර්තා කරන්න' පහසුකම භාවිතා කරන්න. වංචාවක් හෝ තර්ජනයක් සිදුවී ඇත්නම් අදාළ බැංකුව සහ පොලිසියට දැනුම් දෙන්න.",safetyLimitNote:"LankaMarket විසින් භාණ්ඩයේ තත්ත්වය, හිමිකම හෝ ගෙවීම් සහතික කරන්නේ නැහැ. Admin විසින් ලේඛන පරීක්ෂා කළත් එය ගනුදෙනුවේ ආරක්ෂාව සහතික කිරීමක් නොවේ."},
  en:{mainCategoryLabel:"Main category",navCategories:"Categories",navExplore:"Browse listings",navHow:"How it works",postAd:"+ Post an ad",heroEyebrow:"Buy • Sell across Sri Lanka",heroTitle:'Find what you need<br><span>all in one place.</span>',heroText:"Discover vehicles, property, electronics and much more — simply.",searchLabel:"Search",searchPlaceholder:"What are you looking for?",districtLabel:"District",allSriLanka:"All Sri Lanka",searchButton:"Search",freeNote:"Posting an ad is free",browseEyebrow:"Explore",categoryTitle:"Popular categories",allListings:"All listings →",catAll:"All",catProperty:"Property",catVehicles:"Vehicles",catElectronics:"Electronics",catHome:"Home & furniture",catFashion:"Fashion",catAgriculture:"Agriculture",catOther:"Other",freshEyebrow:"Marketplace",latestTitle:"Latest listings",sortLabel:"Sort",sortNewest:"Newest first",sortLow:"Lowest price",sortHigh:"Highest price",minPriceLabel:"Minimum price (LKR)",maxPriceLabel:"Maximum price (LKR)",listingTypeLabel:"Listing type",listingTypeAll:"All listings",listingTypeReal:"Real listings",listingTypeSample:"Sample listings only",emptyTitle:"No listings found",emptyText:"Try another keyword or category.",resetButton:"Show all listings",demoDisclaimer:"These are sample listings added to demonstrate the website layout.",simpleEyebrow:"Simple • Easy",howTitle:"How to use Lanka Market",stepOneTitle:"Search",stepOneText:"Find the item or service you need.",stepTwoTitle:"Check details",stepTwoText:"Review the listing details and location.",stepThreeTitle:"Contact the seller",stepThreeText:"Get in touch with the seller directly.",footerTag:"Sri Lanka's marketplace",footerRights:"All rights reserved.",footerNote:"Trade safely.",safetyGuideButton:"Safety tips",safetyGuideTitle:"Trade safely",safetyGuideIntro:"LankaMarket connects buyers and sellers. Check every item and make your own decision before completing a transaction.",safetyBuyerHeading:"For buyers",safetyBuyer1:"Inspect the item, documents and ownership in person where possible.",safetyBuyer2:"Do not send advance payments before seeing the item and checking the seller.",safetyBuyer3:"Meet in a safe public place and pay only after checking the item where possible.",safetyBuyer4:"Never share OTPs, passwords, bank PINs or card security codes.",safetySellerHeading:"For sellers",safetySeller1:"Post accurate details and genuine photos only for items you own or are authorized to sell.",safetySeller2:"Do not hand over an item until the payment is confirmed directly in your bank or payment account.",safetySeller3:"Do not trust fake payment SMS messages, emails or screenshots.",safetyReportHeading:"If something seems suspicious",safetyReportText:"Use the Report button on the listing. If you experience fraud or threats, contact your bank and the police.",safetyLimitNote:"LankaMarket does not guarantee item condition, ownership or payments. An Admin document check does not guarantee a safe transaction."}
};

let activeCategory="all", currentLanguage=window.lankaUiLanguage?window.lankaUiLanguage():"si", noticeTimer, currentUser=null, liveListings=[], pendingSignupEmail="";
const config=window.LANKA_MARKET_SUPABASE;
const supabaseClient=window.supabase&&config?window.supabase.createClient(config.url,config.publishableKey):null;
const $=id=>document.getElementById(id);
const minPriceInput=$("minPriceInput"),maxPriceInput=$("maxPriceInput"),listingTypeSelect=$("listingTypeSelect");
const grid=$("listingGrid"),emptyState=$("emptyState"),resultCount=$("resultCount"),searchInput=$("searchInput"),districtSelect=$("districtSelect"),sortSelect=$("sortSelect");
let favoriteIds=new Set(),favoriteListings=[];
updateSubcategorySelect($("listingCategory").value,"listingSubcategory");
updateSubcategorySelect($("editListingCategory").value,"editListingSubcategory");

function formatPrice(value){return "Rs. "+new Intl.NumberFormat("en-LK").format(value);}
function escapeHtml(value){return String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}
function showNotice(message){const n=$("notice");n.textContent=message;n.classList.add("show");clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.classList.remove("show"),3500);}
function openDialog(id){$(id).hidden=false;document.body.classList.add("dialog-open");}
function closeDialog(id){$(id).hidden=true;if(!document.querySelector(".dialog-backdrop:not([hidden])"))document.body.classList.remove("dialog-open");}
function relativeTime(date){const days=Math.max(0,Math.floor((Date.now()-new Date(date).getTime())/86400000));if(currentLanguage==="en")return days===0?"Today":days===1?"Yesterday":`${days} days ago`;return days===0?"අද":days===1?"ඊයේ":`දින ${days}කට පෙර`;}
function formatListingTime(value){if(currentLanguage!=="en")return value;const match=String(value||"").match(/^දින (\d+)කට පෙර$/);if(match)return `${match[1]} days ago`;return value==="අද"?"Today":value==="ඊයේ"?"Yesterday":value;}
function favoriteButtonLabel(saved){if(currentLanguage==="en")return saved?"♥ Saved":"♡ Save to favorites";return saved?"♥ සුරැකී ඇත":"♡ ප්‍රියතමට";}
function formatGregorianDate(value,language=currentLanguage){const date=new Date(value);if(Number.isNaN(date.getTime()))return "—";const monthsSi=["ජනවාරි","පෙබරවාරි","මාර්තු","අප්‍රේල්","මැයි","ජූනි","ජූලි","අගෝස්තු","සැප්තැම්බර්","ඔක්තෝබර්","නොවැම්බර්","දෙසැම්බර්"];const monthsEn=["January","February","March","April","May","June","July","August","September","October","November","December"];const day=date.getDate(),month=date.getMonth(),year=date.getFullYear();return language==="si"?`${day} ${monthsSi[month]} ${year}`:`${day} ${monthsEn[month]} ${year}`;}

function listingImagePaths(item){const paths=Array.isArray(item.image_paths)?item.image_paths.filter(Boolean):[];if(!paths.length&&item.image_path)paths.push(item.image_path);return paths.slice(0,5);}
function listingImageUrl(item){const path=listingImagePaths(item)[0];return path&&supabaseClient?supabaseClient.storage.from("listing-images").getPublicUrl(path).data.publicUrl:"";}
function favoriteButtonMarkup(item,extraClass=""){if(item.sample)return "";const saved=favoriteIds.has(String(item.id));return '<button class="button button-outline favorite-toggle '+extraClass+'" type="button" data-toggle-favorite="'+escapeHtml(item.id)+'" aria-pressed="'+saved+'">'+favoriteButtonLabel(saved)+"</button>";}
function updateFavoriteButtons(){document.querySelectorAll("[data-toggle-favorite]").forEach(button=>{const saved=favoriteIds.has(String(button.dataset.toggleFavorite));button.textContent=favoriteButtonLabel(saved);button.setAttribute("aria-pressed",String(saved));});}
function renderListings(){
 const term=searchInput.value.trim().toLocaleLowerCase(),district=districtSelect.value;
 const minPrice=minPriceInput.value.trim()===""?null:Number(minPriceInput.value),maxPrice=maxPriceInput.value.trim()===""?null:Number(maxPriceInput.value),listingType=listingTypeSelect.value;
 let items=[...liveListings,...sampleListings].filter(item=>(activeCategory==="all"||item.category===activeCategory)&&(district==="all"||item.district===district)&&(listingType==="all"||(listingType==="real"&&!item.sample)||(listingType==="sample"&&!!item.sample))&&(minPrice===null||item.price>=minPrice)&&(maxPrice===null||item.price<=maxPrice)&&(!term||[item.title,item.place,item.district,item.category,item.description||""].join(" ").toLocaleLowerCase().includes(term)));
 if(sortSelect.value==="price-low")items.sort((x,y)=>x.price-y.price);
 if(sortSelect.value==="price-high")items.sort((x,y)=>y.price-x.price);
 if(sortSelect.value==="newest")items.sort((x,y)=>new Date(y.created_at||0)-new Date(x.created_at||0));
 grid.innerHTML=items.map(item=>{
  const url=listingImageUrl(item),visual=url?'<img class="listing-photo" src="'+escapeHtml(url)+'" alt="'+escapeHtml(item.title)+'" loading="lazy">':'<span aria-hidden="true">'+escapeHtml(item.icon||"📦")+'</span>';
   return '<article class="listing-card"><div class="listing-art" data-category="'+escapeHtml(item.category)+'"><span class="sample-tag">'+(item.sample?"උදාහරණය":"සැබෑ දැන්වීම")+'</span>'+visual+'</div><div class="listing-body"><h3 class="listing-title">'+escapeHtml(item.title)+'</h3><div class="listing-price">'+formatPrice(item.price)+'</div><div class="listing-meta"><span>⌖ '+escapeHtml(item.place||item.city||"")+'</span><span>'+escapeHtml(formatListingTime(item.time||""))+'</span></div>'+favoriteButtonMarkup(item)+'<button class="button button-outline listing-details-button" type="button" data-open-listing="'+escapeHtml(item.id)+'">'+(currentLanguage==="si"?"විස්තර බලන්න":"View details")+'</button></div></article>';
 }).join("");
 const realCount=items.filter(x=>!x.sample).length,sampleCount=items.filter(x=>x.sample).length;
 resultCount.textContent=currentLanguage==="si"?`ප්‍රතිඵල ${items.length}ක් • සැබෑ ${realCount}ක් • උදාහරණ ${sampleCount}ක්`:`${items.length} results • ${realCount} real • ${sampleCount} samples`;
 emptyState.hidden=items.length!==0;grid.hidden=items.length===0;
}
let activeReportListingId=null;
function openReportDialog(listingId){
 const item=liveListings.find(x=>String(x.id)===String(listingId));
 if(!item||!item.user_id||item.user_id===currentUser?.id)return;
 if(!currentUser){
  $("authMessage").textContent="දැන්වීමක් වාර්තා කිරීමට මුලින් ගිණුමට පිවිසෙන්න.";
  setAuthMode(false);openDialog("authDialog");return;
 }
 activeReportListingId=item.id;$("reportForm").reset();$("reportMessage").textContent="";
 openDialog("reportDialog");
}
async function loadFavorites(){if(!currentUser||!supabaseClient){favoriteIds=new Set();favoriteListings=[];renderListings();return;}const userId=currentUser.id;$("favoritesContent").innerHTML='<p class="dashboard-loading">ප්‍රියතම දැන්වීම් ලබාගනිමින්...</p>';const {data:rows,error}=await supabaseClient.from("favorites").select("listing_id,created_at").eq("user_id",userId).order("created_at",{ascending:false}).limit(200);if(error){console.error("Favorites load failed:",error);$("favoritesContent").innerHTML='<p class="dashboard-error">ප්‍රියතම දැන්වීම් ලබාගැනීමට නොහැකි වුණා.</p>';return;}const ids=(rows||[]).map(row=>row.listing_id);let listings=[];if(ids.length){const result=await supabaseClient.from("listings").select("id,user_id,title,description,price,category,subcategory,district,city,contact_phone,image_path,image_paths,created_at").in("id",ids).eq("status","active");if(result.error){console.error("Favorite listings load failed:",result.error);$("favoritesContent").innerHTML='<p class="dashboard-error">දැන්වීම් ලබාගැනීමට නොහැකි වුණා.</p>';return;}listings=result.data||[];}if(!currentUser||currentUser.id!==userId)return;const byId=new Map(listings.map(item=>[String(item.id),item]));favoriteListings=ids.map(id=>byId.get(String(id))).filter(Boolean).map(item=>({...item,price:Number(item.price),place:item.city,time:relativeTime(item.created_at),sample:false}));favoriteIds=new Set(favoriteListings.map(item=>String(item.id)));$("favoritesContent").innerHTML=favoriteListings.length?favoriteListings.map(item=>{const url=listingImageUrl(item),image=url?'<img class="favorite-thumb" src="'+escapeHtml(url)+'" alt="" loading="lazy">':'<span class="favorite-thumb favorite-placeholder">♡</span>';return '<article class="favorite-item">'+image+'<div class="favorite-item-info"><strong>'+escapeHtml(item.title)+'</strong><span>'+formatPrice(item.price)+' · '+escapeHtml(item.city||item.district||"")+'</span><div class="favorite-item-actions"><button class="button button-outline" type="button" data-open-favorite="'+escapeHtml(item.id)+'">'+(currentLanguage==="si"?"විස්තර බලන්න":"View details")+'</button><button class="button button-report" type="button" data-remove-favorite="'+escapeHtml(item.id)+'">ඉවත් කරන්න</button></div></div></article>';}).join(""):'<p class="dashboard-empty">ඔබ තවම ප්‍රියතම දැන්වීම් එකතු කර නැහැ.</p>';renderListings();updateFavoriteButtons();}
async function toggleFavorite(listingId){const item=liveListings.find(x=>String(x.id)===String(listingId));if(!item||!supabaseClient)return;if(!currentUser){$("authMessage").textContent="ප්‍රියතම දැන්වීම් සුරැකීමට මුලින් ගිණුමට පිවිසෙන්න.";setAuthMode(false);openDialog("authDialog");return;}const id=String(item.id),saved=favoriteIds.has(id);document.querySelectorAll('[data-toggle-favorite="'+id+'"]').forEach(button=>button.disabled=true);const result=saved?await supabaseClient.from("favorites").delete().eq("user_id",currentUser.id).eq("listing_id",item.id):await supabaseClient.from("favorites").insert({user_id:currentUser.id,listing_id:item.id});if(result.error){console.error("Favorite update failed:",result.error);showNotice("ප්‍රියතම ලැයිස්තුව වෙනස් කිරීමට නොහැකි වුණා.");document.querySelectorAll('[data-toggle-favorite="'+id+'"]').forEach(button=>button.disabled=false);return;}await loadFavorites();if(!$("detailsDialog").hidden)openListingDetails(item.id);showNotice(saved?"ප්‍රියතම ලැයිස්තුවෙන් ඉවත් කළා.":"ප්‍රියතම දැන්වීම් අතරට එක් කළා.");}
async function showFavorites(){if(!currentUser){$("authMessage").textContent="ප්‍රියතම දැන්වීම් බැලීමට මුලින් ගිණුමට පිවිසෙන්න.";setAuthMode(false);openDialog("authDialog");return;}openDialog("favoritesDialog");await loadFavorites();}
function openListingDetails(id){
 const item=[...liveListings,...sampleListings].find(x=>String(x.id)===String(id));if(!item)return;
 const url=listingImageUrl(item),phone=String(item.contact_phone||"").replace(/[^0-9]/g,""),wa=phone?(phone.startsWith("0")?"94"+phone.slice(1):phone):"";
 const related=[...liveListings,...sampleListings].filter(x=>String(x.id)!==String(item.id)&&x.category===item.category).slice(0,3);
 const paths=listingImagePaths(item),image=paths.length?'<div class="details-gallery">'+paths.map(path=>'<img class="details-image" src="'+escapeHtml(supabaseClient.storage.from("listing-images").getPublicUrl(path).data.publicUrl)+'" alt="'+escapeHtml(item.title)+'" loading="lazy">').join("")+'</div>':'<div class="details-placeholder">'+escapeHtml(item.icon||"📦")+'</div>';
  const contacts=(phone?'<a class="detail-contact-button" href="tel:'+escapeHtml(phone)+'">📞 '+(currentLanguage==="si"?"දුරකථනයෙන් අමතන්න":"Call seller")+'</a>':"")+(wa?'<a class="detail-contact-button whatsapp-button" href="https://wa.me/'+escapeHtml(wa)+'" target="_blank" rel="noopener noreferrer">'+(currentLanguage==="si"?"WhatsApp පණිවිඩයක් යවන්න":"Message on WhatsApp")+'</a>':"");
  $("detailsContent").innerHTML=image+`<section class="details-safety-warning"><strong>⚠️ ${currentLanguage==="si"?"ගනුදෙනුවට පෙර සැලකිලිමත් වන්න":"Trade carefully"}</strong><p>${currentLanguage==="si"?"භාණ්ඩය පරීක්ෂා නොකර මුදල් අත්තිකාරම් ලෙස යවන්න එපා. ගෙවීම තහවුරු කරගන්න.":"Do not pay in advance before inspecting the item. Verify payment directly."}</p><button type="button" class="safety-inline-link" data-open-safety>${currentLanguage==="si"?"සියලු ආරක්ෂක උපදෙස් බලන්න":"View all safety tips"}</button></section>`+favoriteButtonMarkup(item,"favorite-detail-button")+(item.user_id?'<div class="details-action-row"><button class="button button-outline seller-profile-button" type="button" data-seller-profile="'+escapeHtml(item.user_id)+'">'+(currentLanguage==="si"?"විකුණුම්කරුගේ පැතිකඩ බලන්න":"View seller profile")+'</button>'+(!currentUser||currentUser.id!==item.user_id?'<button class="button button-report" type="button" data-report-listing="'+escapeHtml(item.id)+'">'+(currentLanguage==="si"?"වාර්තා කරන්න":"Report")+'</button>':"")+'</div>':"")+'<span class="eyebrow">'+(item.sample?(currentLanguage==="si"?"උදාහරණ දැන්වීම":"Sample listing"):(currentLanguage==="si"?"සැබෑ දැන්වීම":"Real listing"))+'</span><h2 class="details-title">'+escapeHtml(item.title)+'</h2><div class="details-price">'+formatPrice(item.price)+'</div><div class="details-location">⌖ '+escapeHtml(item.district||"")+' · '+escapeHtml(item.city||item.place||"")+'</div><section class="details-description"><h3>'+(currentLanguage==="si"?"දැන්වීමේ විස්තර":"Listing details")+'</h3><p>'+escapeHtml(item.description||(currentLanguage==="si"?"මෙම උදාහරණ දැන්වීමට අමතර විස්තර ඇතුළත් කර නැත.":"No additional details are available for this sample listing."))+'</p></section>'+(contacts?'<div class="details-contacts">'+contacts+'</div>':'<p class="details-contact-note">'+(currentLanguage==="si"?"විකුණුම්කරුගේ සම්බන්ධතා තොරතුරු ලබා දී නැත.":"Seller contact information is not available.")+'</p>')+(related.length?'<section class="related-listings"><h3>'+(currentLanguage==="si"?"අදාළ වෙනත් දැන්වීම්":"Related listings")+'</h3><div class="related-grid">'+related.map(x=>'<button class="related-item" type="button" data-open-listing="'+escapeHtml(x.id)+'"><strong>'+escapeHtml(x.title)+'</strong><span>'+formatPrice(x.price)+'</span></button>').join("")+'</div></section>':"");
 openDialog("detailsDialog");
}
async function loadLiveListings(){
  if(!supabaseClient){showNotice("දත්ත සම්බන්ධතාවය සූදානම් නැහැ.");return;}
  const {data,error}=await supabaseClient.from("listings").select("id,user_id,title,description,price,category,subcategory,district,city,contact_phone,image_path,image_paths,created_at").eq("status","active").order("created_at",{ascending:false}).limit(100);
  if(error){console.error("Listing load error:",error);return;}
  liveListings=(data||[]).map(x=>({...x,price:Number(x.price),place:x.city,time:relativeTime(x.created_at),sample:false}));
  renderListings();
}
function setLanguage(language){
  currentLanguage=language;document.documentElement.lang=language;updateSubcategorySelect($("listingCategory").value,"listingSubcategory",$("listingSubcategory").value);updateSubcategorySelect($("editListingCategory").value,"editListingSubcategory",$("editListingSubcategory").value);
  if(window.lankaTranslateUi)window.lankaTranslateUi(language);
  updateAuthCopy();
  document.querySelectorAll("[data-i18n]").forEach(el=>{const v=translations[language][el.dataset.i18n];if(v)el.innerHTML=v;});
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{const v=translations[language][el.dataset.i18nPlaceholder];if(v)el.placeholder=v;});
  $("languageToggle").textContent=language==="si"?"EN":"සිං";renderListings();
  if(currentUser&&!$("profileDialog").hidden)loadSellerVerificationPanel();
}
function setAuthUI(user){
  currentUser=user;
  if(user)loadFavorites();else{favoriteIds=new Set();favoriteListings=[];renderListings();}
  $("accountButton").textContent=user?(user.email.split("@")[0]):"පිවිසෙන්න";
  $("headerMyListingsButton").hidden=!user;
  $("headerMyListingsButton").textContent=currentLanguage==="si"?"මගේ දැන්වීම්":"My listings";
  $("headerMyFavoritesButton").hidden=!user;
  $("headerMyFavoritesButton").textContent=currentLanguage==="si"?"♡ ප්‍රියතම":"♡ Favorites";
  $("postAdButton").textContent=currentLanguage==="si"?"+ දැන්වීමක් පළ කරන්න":"+ Post an ad";
  $("authTitle").textContent=user?"ඔබගේ ගිණුම":"ගිණුමට පිවිසෙන්න";
  $("authHelp").textContent=user?"ඔබ Lanka Market වෙත පිවිසී ඇත.":"ඔබගේ ගිණුමට පිවිසෙන්න හෝ අලුත් ගිණුමක් සාදන්න.";
  $("authForm").hidden=!!user;$("authSwitch").hidden=!!user;$("authForgotPassword").hidden=!!user||$("authForm").dataset.mode==="signup";
  $("otpForm").hidden=true;$("resetRequestForm").hidden=true;$("resetOtpForm").hidden=true;$("passwordRecoveryForm").hidden=true;$("accountActions").hidden=!user;
  $("signedInEmail").textContent=user?.email||"";
}
let pendingRecoveryEmail="";
let dashboardListings=[];
async function loadMyListings(){
 if(!currentUser||!supabaseClient)return;
 $("myListingsContent").innerHTML='<p class="dashboard-loading">දැන්වීම් ලබාගනිමින්...</p>';$("dashboardMessage").textContent="";
 const {data,error}=await supabaseClient.from("listings").select("id,title,description,price,category,subcategory,district,city,contact_phone,image_path,image_paths,status,created_at").eq("user_id",currentUser.id).order("created_at",{ascending:false}).limit(100);
 if(error){console.error("My listings load error:",error);$("myListingsContent").innerHTML='<p class="dashboard-error">දැන්වීම් ලබාගැනීමට නොහැකි වුණා. නැවත උත්සාහ කරන්න.</p>';return;}
 const items=data||[];dashboardListings=items;
 const counts={pending:0,active:0,rejected:0,sold:0};items.forEach(item=>{if(counts[item.status]!==undefined)counts[item.status]++;});
 $("myListingsSummary").innerHTML='<div><strong>'+items.length+'</strong><span>මුළු දැන්වීම්</span></div><div><strong>'+counts.pending+'</strong><span>පරීක්ෂාවේ</span></div><div><strong>'+counts.active+'</strong><span>සක්‍රිය</span></div><div><strong>'+counts.rejected+'</strong><span>ප්‍රතික්ෂේප</span></div>';
 if(!items.length){$("myListingsContent").innerHTML='<div class="dashboard-empty"><strong>ඔබ තවම දැන්වීමක් පළ කර නැහැ.</strong><p>ඔබගේ පළමු දැන්වීම දැන්ම පළ කරන්න.</p></div>';return;}
 const labels={pending:"පරීක්ෂාවෙහි",active:"සක්‍රිය",rejected:"ප්‍රතික්ෂේපිත",sold:"විකිණී අවසන්"};
 $("myListingsContent").innerHTML=items.map(item=>{
  const editable=["pending","active","rejected"].includes(item.status);
  return '<article class="my-listing-row"><div class="my-listing-info"><strong>'+escapeHtml(item.title)+'</strong><span>'+formatPrice(Number(item.price))+' · '+escapeHtml(item.district)+' · '+escapeHtml(item.city)+'</span><span class="listing-status status-'+escapeHtml(item.status)+'">'+(labels[item.status]||escapeHtml(item.status))+'</span>'+(item.status==="active"?'<small>සංස්කරණය කළහොත් නැවත Admin අනුමැතිය අවශ්‍ය වේ.</small>':"")+'</div><div class="my-listing-actions">'+(editable?'<button class="button button-outline" type="button" data-edit-listing="'+escapeHtml(item.id)+'">සංස්කරණය</button>':"")+'<button class="button button-danger" type="button" data-delete-listing="'+escapeHtml(item.id)+'">මකන්න</button></div></article>';
 }).join("");
}
let editListingPhotoPaths=[],editListingOriginalPhotoPaths=[],editPhotoObjectUrls=[];
function ensureEditPhotoControls(){
 const form=$("editListingForm");if($("editListingPhotoControls"))return;
 const controls=document.createElement("div");controls.id="editListingPhotoControls";controls.className="photo-upload-field";
 controls.innerHTML='<div class="photo-upload-title" id="editPhotoHeading"></div><p class="photo-upload-help" id="editPhotoHelp"></p><div id="editListingPhotoPreview" class="photo-preview-grid"></div><label class="photo-upload-label" for="editListingImages" id="editPhotoPickerLabel"></label><input class="photo-upload-input" id="editListingImages" type="file" accept="image/jpeg,image/png,image/webp" multiple><button class="button button-outline" id="editClearNewPhotos" type="button" hidden></button>';
 form.insertBefore(controls,$("editListingSubmit"));
 $("editListingImages").addEventListener("change",renderEditPhotoPreview);
 $("editClearNewPhotos").addEventListener("click",()=>{$("editListingImages").value="";renderEditPhotoPreview();});
 $("editListingPhotoPreview").addEventListener("click",event=>{
  const remove=event.target.closest("[data-remove-edit-photo]");if(!remove)return;
  const index=Number(remove.dataset.removeEditPhoto);if(Number.isInteger(index)&&index>=0&&index<editListingPhotoPaths.length){editListingPhotoPaths.splice(index,1);renderEditPhotoPreview();}
 });
 const style=document.createElement("style");style.id="edit-photo-control-style";style.textContent="#editListingPhotoPreview .photo-preview-item{position:relative}#editListingPhotoPreview .photo-preview-item button{width:100%;padding:6px;border:1px solid #e7baba;border-radius:7px;background:#fff;color:#a52a2a;font-size:10px;font-weight:700;cursor:pointer}#editListingPhotoControls .photo-upload-help{line-height:1.6}#editListingPhotoControls .photo-upload-label{display:inline-flex;align-items:center;justify-content:center;width:fit-content;min-height:40px;padding:9px 14px;border:1px solid #a9cbb0;border-radius:9px;background:#e5f3e8;color:#14532d;font-size:12px;font-weight:800;cursor:pointer}#editListingPhotoControls .photo-upload-input{display:block;width:100%;padding:9px;border:1px solid #cbdccf;border-radius:9px;background:#fff;font-size:12px}";
 document.head.append(style);
}
function renderEditPhotoPreview(){
 const box=$("editListingPhotoPreview");if(!box)return;
 editPhotoObjectUrls.forEach(url=>URL.revokeObjectURL(url));editPhotoObjectUrls=[];
 const files=Array.from($("editListingImages").files||[]),language=currentLanguage==="en";
 $("editPhotoHeading").textContent=language?"Listing photos":"දැන්වීමේ ඡායාරූප";
 $("editPhotoHelp").textContent=language?"Keep, remove or add photos. Up to 5 photos total; JPG, PNG or WEBP, maximum 5 MB each.":"දැනට ඇති ඡායාරූප තියාගන්න, ඉවත් කරන්න හෝ අලුතින් එක් කරන්න. ඡායාරූප 5ක් දක්වා පමණයි. JPG, PNG හෝ WEBP · එකක් උපරිම 5 MB.";
 $("editPhotoPickerLabel").textContent=language?"Choose photos":"ඡායාරූප තෝරන්න";
 $("editClearNewPhotos").textContent=language?"Clear newly selected photos":"අලුතින් තෝරාගත් ඡායාරූප ඉවත් කරන්න";
 $("editClearNewPhotos").hidden=!files.length;box.innerHTML="";
 editListingPhotoPaths.forEach((path,index)=>{
  const card=document.createElement("div");card.className="photo-preview-item";
  const img=document.createElement("img");img.src=supabaseClient.storage.from("listing-images").getPublicUrl(path).data.publicUrl;img.alt=language?"Existing listing photo":"දැනට ඇති දැන්වීමේ ඡායාරූපය";
  const remove=document.createElement("button");remove.type="button";remove.dataset.removeEditPhoto=String(index);remove.textContent=language?"Remove photo":"ඡායාරූපය ඉවත් කරන්න";
  card.append(img,remove);box.append(card);
 });
 files.forEach(file=>{
  const card=document.createElement("div");card.className="photo-preview-item";
  const img=document.createElement("img"),url=URL.createObjectURL(file);editPhotoObjectUrls.push(url);img.src=url;img.alt=file.name;
  const name=document.createElement("span");name.textContent=(language?"New: ":"අලුත්: ")+file.name;card.append(img,name);box.append(card);
 });
}
function openEditListing(id){
 const item=dashboardListings.find(x=>String(x.id)===String(id));if(!item||!["pending","active","rejected"].includes(item.status))return;
 $("editListingId").value=item.id;$("editListingTitle").value=item.title;$("editListingDescription").value=item.description;$("editListingPrice").value=item.price;$("editListingCategory").value=item.category;updateSubcategorySelect(item.category,"editListingSubcategory",item.subcategory||"");$("editListingDistrict").value=item.district;$("editListingCity").value=item.city;$("editListingPhone").value=item.contact_phone;$("editListingMessage").textContent="";
 editListingPhotoPaths=listingImagePaths(item).slice();editListingOriginalPhotoPaths=editListingPhotoPaths.slice();ensureEditPhotoControls();$("editListingImages").value="";
 $("editListingDialog").querySelector(".dialog-help").textContent=currentLanguage==="en"?"Edited listings are sent for admin review again. Existing photos stay unless you remove them.":"වෙනස් කළ දැන්වීම නැවත පරීක්ෂාවට යොමු වෙනවා. ඔබ ඉවත් නොකළ ඡායාරූප ඒ විදිහටම තියෙනවා.";
 renderEditPhotoPreview();closeDialog("dashboardDialog");openDialog("editListingDialog");
}
async function showMyListings(){if(!currentUser){setAuthMode(false);openDialog("authDialog");return;}openDialog("dashboardDialog");await loadMyListings();}
async function loadOwnProfile(){
 if(!currentUser||!supabaseClient)return null;
 const {data,error}=await supabaseClient.from("profiles").select("id,display_name,phone,district,city,bio,is_public").eq("id",currentUser.id).maybeSingle();
 if(error)throw error;
 if(data)return data;
 const fallback=String(currentUser.user_metadata?.display_name||currentUser.email?.split("@")[0]||"Lanka Market Seller").slice(0,80);
 const {data:created,error:createError}=await supabaseClient.from("profiles").insert({id:currentUser.id,display_name:fallback,is_public:true}).select("id,display_name,phone,district,city,bio,is_public").single();
 if(createError)throw createError;
 return created;
}
async function loadSellerVerificationPanel(){
 const si=currentLanguage!=="en";
 $("sellerVerificationTitle").textContent=si?"අනන්‍යතාව තහවුරු කරගන්න":"Verify your identity";
 $("sellerVerificationIntro").textContent=si?"ඔබගේ අනන්‍යතාව පරීක්ෂා කිරීම සඳහා රජයෙන් නිකුත් කළ ඡායාරූප සහිත ලේඛනයක් යවන්න. මෙය Adminට පමණක් පෙනේ.":"Submit a government-issued photo ID for review. Only authorized Admins can access it.";
 $("verificationDocumentTypeLabel").textContent=si?"ලේඛන වර්ගය":"Document type";
 $("verificationFilesLabel").textContent=si?"ලේඛනයේ ඡායාරූප (ඉදිරිපස / පිටුපස)":"Document images (front / back)";
 $("verificationUploadHint").textContent=si?"JPG, PNG, WEBP හෝ PDF. උපරිම ගොනු 2ක්; එක් ගොනුවක් 5 MB දක්වා.":"JPG, PNG, WEBP or PDF. Up to 2 files; maximum 5 MB each.";
 $("verificationPrivacyHint").textContent=si?"ලේඛන Public වෙන්නේ නැහැ. පරීක්ෂාවෙන් පසු Admin විසින් මකා දමන තුරු ආරක්ෂිතව තබාගනී.":"Documents are private. Admin can delete them after review.";
 $("verificationSubmitButton").textContent=si?"පරීක්ෂාව සඳහා යවන්න":"Submit for review";
 const opts=$("verificationDocumentType").options;opts[0].text=si?"ජාතික හැඳුනුම්පත (NIC)":"National Identity Card (NIC)";opts[1].text=si?"විදේශ ගමන් බලපත්‍රය (Passport)":"Passport";opts[2].text=si?"රියදුරු බලපත්‍රය":"Driving licence";
 const status=$("sellerVerificationStatus"),form=$("sellerVerificationForm"),message=$("sellerVerificationMessage");
 if(!currentUser||!supabaseClient)return;
 message.textContent="";
 status.textContent=currentLanguage==="si"?"තොරතුරු ලබාගනිමින්...":"Loading your verification status...";
 form.hidden=true;
 const {data,error}=await supabaseClient.from("seller_verification_requests")
  .select("id,document_type,status,submitted_at,reviewed_at,admin_note")
  .eq("seller_id",currentUser.id).order("submitted_at",{ascending:false}).limit(1).maybeSingle();
 if(error){console.error("Seller verification status load failed:",error);status.textContent=currentLanguage==="si"?"තත්ත්වය ලබාගැනීමට නොහැකි වුණා. නැවත උත්සාහ කරන්න.":"Could not load verification status. Please try again.";return;}
 if(data?.status==="pending"){
  status.textContent=currentLanguage==="si"?"ඔබේ ලේඛන ලැබුණා. Admin පරීක්ෂා කරන තුරු රැඳී සිටින්න.":"Your documents were received. Please wait for Admin review.";
  return;
 }
 if(data?.status==="approved"){
  status.textContent=currentLanguage==="si"?"ඔබේ අනන්‍යතාව තහවුරු කර ඇත.":"Your identity has been verified.";
  return;
 }
 if(data?.status==="rejected"){
  status.textContent=(currentLanguage==="si"?"පෙර ඉදිරිපත් කළ ලේඛන පිළිගත්තේ නැහැ. හේතුව: ":"Your previous submission was not accepted. Reason: ")+(data.admin_note||"—");
 }
 form.hidden=false;
}
async function submitSellerVerification(event){
 event.preventDefault();
 if(!currentUser||!supabaseClient)return;
 const files=Array.from($("verificationDocumentFiles").files||[]);
 const message=$("sellerVerificationMessage"),button=$("verificationSubmitButton");
 const allowed=["image/jpeg","image/png","image/webp","application/pdf"];
 if(files.length<1||files.length>2){message.textContent=currentLanguage==="si"?"ලේඛන ගොනු 1ක් හෝ 2ක් තෝරන්න.":"Choose one or two document files.";return;}
 if(files.some(file=>!allowed.includes(file.type)||file.size>5*1024*1024||file.size===0)){message.textContent=currentLanguage==="si"?"JPG, PNG, WEBP හෝ PDF ගොනු පමණක් තෝරන්න. එක් ගොනුවක් 5 MB ට අඩු විය යුතුයි.":"Use JPG, PNG, WEBP or PDF files. Each file must be 5 MB or smaller.";return;}
 button.disabled=true;message.textContent=currentLanguage==="si"?"ලේඛන ආරක්ෂිතව යවමින්...":"Uploading documents securely...";
 const requestFolder=currentUser.id+"/"+crypto.randomUUID();
 const uploaded=[];
 try{
  for(const file of files){
   const ext=file.type==="application/pdf"?"pdf":file.type==="image/png"?"png":file.type==="image/webp"?"webp":"jpg";
   const path=requestFolder+"/"+crypto.randomUUID()+"."+ext;
   const {error}=await supabaseClient.storage.from("seller-verification-documents").upload(path,file,{contentType:file.type,cacheControl:"0",upsert:false});
   if(error)throw error;
   uploaded.push(path);
  }
  const {error:insertError}=await supabaseClient.from("seller_verification_requests").insert({
   seller_id:currentUser.id,
   document_type:$("verificationDocumentType").value,
   storage_paths:uploaded,
   status:"pending"
  });
  if(insertError)throw insertError;
  $("sellerVerificationForm").reset();
  message.textContent=currentLanguage==="si"?"ලේඛන Admin වෙත සාර්ථකව යැව්වා.":"Documents submitted to Admin successfully.";
  await loadSellerVerificationPanel();
 }catch(error){
  console.error("Seller verification upload failed:",error);
  if(uploaded.length){const {error:cleanupError}=await supabaseClient.storage.from("seller-verification-documents").remove(uploaded);if(cleanupError)console.error("Verification upload cleanup failed:",cleanupError);}
  message.textContent=error.code==="23505"?(currentLanguage==="si"?"දැනටමත් පරීක්ෂාවට යොමු කළ ලේඛනයක් තිබෙනවා.":"You already have a pending verification request."):(currentLanguage==="si"?"ලේඛන යැවීමට නොහැකි වුණා. ගොනු පරීක්ෂා කර නැවත උත්සාහ කරන්න.":"Could not submit documents. Check the files and try again.");
 }finally{button.disabled=false;}
}
async function openMyProfile(){
 if(!currentUser){setAuthMode(false);openDialog("authDialog");return;}
 $("profileMessage").textContent="පැතිකඩ ලබාගනිමින්...";
 openDialog("profileDialog");
 try{
  const p=await loadOwnProfile();
  $("profileDisplayName").value=p.display_name||"";
  $("profilePhone").value=p.phone||"";
  $("profileDistrict").value=p.district||"";
  $("profileCity").value=p.city||"";
  $("profileBio").value=p.bio||"";
  $("profileIsPublic").checked=!!p.is_public;
  $("profileMessage").textContent="";
  await loadSellerVerificationPanel();
 }catch(error){console.error("Profile load error:",error);$("profileMessage").textContent="පැතිකඩ ලබාගැනීමට නොහැකි වුණා. නැවත උත්සාහ කරන්න.";}
}
async function openSellerProfile(userId){
 if(!userId||!supabaseClient)return;
 $("sellerProfileContent").innerHTML='<p class="dashboard-loading">විකුණුම්කරුගේ තොරතුරු ලබාගනිමින්...</p>';
 openDialog("sellerProfileDialog");
 const {data:profile,error}=await supabaseClient.from("profiles").select("id,display_name,phone,district,city,bio,is_public,created_at,identity_verified,identity_verified_at").eq("id",userId).maybeSingle();
 if(error||!profile||!profile.is_public){
  $("sellerProfileContent").innerHTML='<span class="eyebrow">Lanka Market</span><h2>විකුණුම්කරු පැතිකඩ</h2><p class="seller-profile-empty">මෙම විකුණුම්කරු පොදු පැතිකඩක් සකස් කර නැහැ. දැන්වීමේ ඇති සම්බන්ධතා තොරතුරු භාවිතා කරන්න.</p>';
  return;
 }
 const {data:listings,error:listError}=await supabaseClient.from("listings").select("id,title,price,district,city").eq("user_id",userId).eq("status","active").order("created_at",{ascending:false}).limit(50);
 const phone=String(profile.phone||"").replace(/[^0-9]/g,"");
 const wa=phone?(phone.startsWith("0")?"94"+phone.slice(1):phone):"";
 const name=escapeHtml(profile.display_name||"Lanka Market Seller");
 const profileDate=profile.created_at?new Date(profile.created_at):null;
 const profileDateText=profile.created_at?formatGregorianDate(profile.created_at):"—";
 const activeCount=Array.isArray(listings)?listings.length:0;
 const verified=profile.identity_verified===true;
 const verifiedDateText=profile.identity_verified_at?formatGregorianDate(profile.identity_verified_at):"";
 const verificationInfo=verified
  ?'<p class="seller-verified-note"><strong>✓ '+(currentLanguage==="si"?"අනන්‍යතා ලේඛන Admin විසින් පරීක්ෂා කර ඇත":"Identity documents checked by Admin")+'</strong>'+(verifiedDateText?'<span>'+(currentLanguage==="si"?"තහවුරු කළ දිනය: ":"Verified on: ")+escapeHtml(verifiedDateText)+'</span>':"")+'<span>'+(currentLanguage==="si"?"මෙය භාණ්ඩයේ හිමිකම හෝ ගනුදෙනුව සහතික කිරීමක් නොවේ.":"This does not guarantee item ownership or the transaction.")+'</span></p>'
  :'<p class="seller-unverified-note"><strong>'+(currentLanguage==="si"?"අනන්‍යතාව තහවුරු කර නැත":"Identity not verified")+'</strong><span>ⓘ '+(currentLanguage==="si"?"මෙම විකුණුම්කරුගේ අනන්‍යතා ලේඛන LankaMarket විසින් පරීක්ෂා කර නැහැ. ගනුදෙනුවට පෙර ඔබම පරීක්ෂා කරන්න.":"LankaMarket has not checked this seller’s identity documents. Please verify details yourself before a transaction.")+'</span></p>';
 const trustInfo='<section class="seller-trust-info" aria-label="විකුණුම්කරු පිළිබඳ විශ්වාස තොරතුරු"><div class="seller-trust-stats"><div><span>'+(currentLanguage==="si"?"සක්‍රිය දැන්වීම්":"Active listings")+'</span><strong>'+activeCount+'</strong></div><div><span>'+(currentLanguage==="si"?"පැතිකඩ සකස් කළ දිනය":"Profile created")+'</span><strong>'+escapeHtml(profileDateText)+'</strong></div></div>'+verificationInfo+'</section>';
 $("sellerProfileContent").innerHTML='<span class="eyebrow">Lanka Market · විකුණුම්කරු</span><div class="seller-profile-heading"><div class="seller-profile-avatar">'+escapeHtml((profile.display_name||"L").trim().charAt(0).toUpperCase())+'</div><div><h2>'+name+'</h2><div class="seller-profile-location">'+escapeHtml([profile.city,profile.district].filter(Boolean).join(" · ")||"ශ්‍රී ලංකාව")+'</div></div></div>'+trustInfo+(profile.bio?'<div class="seller-profile-bio">'+escapeHtml(profile.bio)+'</div>':"")+(wa?'<a class="seller-profile-contact" href="https://wa.me/'+escapeHtml(wa)+'" target="_blank" rel="noopener noreferrer">WhatsApp මගින් අමතන්න</a>':"")+'<h3>සක්‍රිය දැන්වීම් ('+(listings?.length||0)+')</h3>'+(listError?'<p class="seller-profile-empty">දැන්වීම් ලබාගැනීමට නොහැකි වුණා.</p>':listings?.length?'<div class="seller-profile-listings">'+listings.map(x=>'<button type="button" class="seller-profile-listing" data-open-listing="'+escapeHtml(x.id)+'"><strong>'+escapeHtml(x.title)+' · '+escapeHtml(x.city||x.district||"")+'</strong><span>'+formatPrice(Number(x.price))+' · '+(currentLanguage==="si"?"විස්තර බලන්න":"View details")+'</span></button>').join("")+'</div>':'<p class="seller-profile-empty">දැනට සක්‍රිය දැන්වීම් නැහැ.</p>');
}

function authCopy(si,en){return currentLanguage==="si"?si:en;}
function updateAuthCopy(){
  $("authForgotPassword").textContent=authCopy("මුරපදය අමතකද?","Forgot password?");
  $("resetEmailText").textContent=authCopy("විද්‍යුත් තැපෑල","Email address");
  $("resetRequestSubmit").textContent=authCopy("කේතයක් Email කරන්න","Send code by email");
  $("resetRequestBack").textContent=authCopy("ආපසු යන්න","Back to sign in");
  $("resetOtpCodeText").textContent=authCopy("Email එකට ලැබුණු ඉලක්කම් 6ක කේතය","6-digit code sent to your email");
  $("resetOtpPasswordText").textContent=authCopy("අලුත් මුරපදය","New password");
  $("resetOtpConfirmText").textContent=authCopy("අලුත් මුරපදය නැවත ඇතුළත් කරන්න","Confirm new password");
  $("resetOtpSubmit").textContent=authCopy("කේතය තහවුරු කර මුරපදය වෙනස් කරන්න","Verify code and change password");
  $("resetOtpBack").textContent=authCopy("ආපසු යන්න","Back");
  $("recoveryPasswordText").textContent=authCopy("අලුත් මුරපදය","New password");
  $("recoveryConfirmText").textContent=authCopy("අලුත් මුරපදය නැවත ඇතුළත් කරන්න","Confirm new password");
  $("recoverySubmit").textContent=authCopy("අලුත් මුරපදය සුරකින්න","Save new password");
  if(!$("resetRequestForm").hidden){
    $("authTitle").textContent=authCopy("මුරපදය නැවත සකස් කරන්න","Reset your password");
    $("authHelp").textContent=authCopy("ඔබගේ ගිණුමට සම්බන්ධ Email ලිපිනය ඇතුළත් කරන්න. කේතයක් එවන්නම්.","Enter the email address linked to your account. We'll send a verification code.");
  }
  if(!$("passwordRecoveryForm").hidden){
    $("authTitle").textContent=authCopy("අලුත් මුරපදයක් සකස් කරන්න","Choose a new password");
    $("authHelp").textContent=authCopy("ඔබගේ ගිණුම සඳහා අලුත් මුරපදයක් ඇතුළත් කරන්න.","Enter a new password for your account.");
  }
}
function setAuthMode(signup){
  $("otpForm").hidden=true;$("resetRequestForm").hidden=true;$("resetOtpForm").hidden=true;$("passwordRecoveryForm").hidden=true;
  $("authForm").hidden=false;$("authSwitch").hidden=false;
  $("authForm").dataset.mode=signup?"signup":"login";
  $("authTitle").textContent=signup?authCopy("අලුත් ගිණුමක් සාදන්න","Create an account"):authCopy("ගිණුමට පිවිසෙන්න","Sign in to your account");
  $("authHelp").textContent=authCopy("ඔබගේ ගිණුමට පිවිසෙන්න හෝ අලුත් ගිණුමක් සාදන්න.","Sign in or create a new account.");
  $("authSubmit").textContent=signup?authCopy("ලියාපදිංචි වන්න","Sign up"):authCopy("පිවිසෙන්න","Sign in");
  $("authNameWrap").hidden=!signup;
  $("authPassword").autocomplete=signup?"new-password":"current-password";
  $("authSwitch").textContent=signup?authCopy("දැනටමත් ගිණුමක් තිබේද? පිවිසෙන්න","Already have an account? Sign in"):authCopy("ගිණුමක් නැද්ද? ලියාපදිංචි වන්න","Don't have an account? Sign up");
  $("authForgotPassword").hidden=signup;
  updateAuthCopy();
  $("authMessage").textContent="";
}
function showPasswordRecoveryForm(){
  $("authForm").hidden=true;$("otpForm").hidden=true;$("resetRequestForm").hidden=true;
  $("passwordRecoveryForm").hidden=false;$("authSwitch").hidden=true;
  $("authForgotPassword").hidden=true;$("accountActions").hidden=true;
  $("authTitle").textContent=authCopy("අලුත් මුරපදයක් සකස් කරන්න","Choose a new password");
  $("authHelp").textContent=authCopy("ඔබගේ ගිණුම සඳහා අලුත් මුරපදයක් ඇතුළත් කරන්න.","Enter a new password for your account.");
  $("recoveryPasswordText").textContent=authCopy("අලුත් මුරපදය","New password");
  $("recoveryConfirmText").textContent=authCopy("අලුත් මුරපදය නැවත ඇතුළත් කරන්න","Confirm new password");
  $("authMessage").textContent="";
  $("recoveryPassword").value="";$("recoveryPasswordConfirm").value="";
  updateAuthCopy();
  openDialog("authDialog");
}

grid.addEventListener("click",event=>{const favorite=event.target.closest("[data-toggle-favorite]");if(favorite){toggleFavorite(favorite.dataset.toggleFavorite);return;}const button=event.target.closest("[data-open-listing]");if(button)openListingDetails(button.dataset.openListing);});
$("detailsContent").addEventListener("click",event=>{if(event.target.closest("[data-open-safety]")){openDialog("safetyGuideDialog");return;}const favorite=event.target.closest("[data-toggle-favorite]");if(favorite){toggleFavorite(favorite.dataset.toggleFavorite);return;}const seller=event.target.closest("[data-seller-profile]");if(seller){openSellerProfile(seller.dataset.sellerProfile);return;}const report=event.target.closest("[data-report-listing]");if(report){openReportDialog(report.dataset.reportListing);return;}const button=event.target.closest("[data-open-listing]");if(button)openListingDetails(button.dataset.openListing);});
$("sellerProfileContent").addEventListener("click",event=>{const button=event.target.closest("[data-open-listing]");if(button)openListingDetails(button.dataset.openListing);});
$("categoryGrid").addEventListener("click",event=>{
  const button=event.target.closest("[data-category]");if(!button)return;
  activeCategory=button.dataset.category;
  document.querySelectorAll(".category-card").forEach(card=>card.classList.toggle("active",card===button));
  renderListings();$("listings").scrollIntoView({behavior:"smooth",block:"start"});
});
$("listingCategory").addEventListener("change",()=>updateSubcategorySelect($("listingCategory").value,"listingSubcategory"));
$("editListingCategory").addEventListener("change",()=>updateSubcategorySelect($("editListingCategory").value,"editListingSubcategory"));
$("searchForm").addEventListener("submit",event=>{event.preventDefault();renderListings();$("listings").scrollIntoView({behavior:"smooth",block:"start"});});
searchInput.addEventListener("input",renderListings);districtSelect.addEventListener("change",renderListings);sortSelect.addEventListener("change",renderListings);minPriceInput.addEventListener("input",renderListings);maxPriceInput.addEventListener("input",renderListings);listingTypeSelect.addEventListener("change",renderListings);
$("resetFilters").addEventListener("click",()=>{activeCategory="all";searchInput.value="";districtSelect.value="all";minPriceInput.value="";maxPriceInput.value="";listingTypeSelect.value="all";sortSelect.value="newest";document.querySelectorAll(".category-card").forEach(c=>c.classList.toggle("active",c.dataset.category==="all"));renderListings();});
$("languageToggle").addEventListener("click",()=>setLanguage(currentLanguage==="si"?"en":"si"));
$("safetyGuideButton").addEventListener("click",()=>openDialog("safetyGuideDialog"));
$("accountButton").addEventListener("click",()=>{if(currentUser){setAuthUI(currentUser);$("authMessage").textContent="";}else setAuthMode(false);openDialog("authDialog");});
$("postAdButton").addEventListener("click",()=>{if(!currentUser){setAuthMode(false);$("authMessage").textContent="දැන්වීමක් පළ කිරීමට මුලින් ගිණුමට පිවිසෙන්න.";openDialog("authDialog");return;}$("listingMessage").textContent="";openDialog("listingDialog");});
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeDialog(b.dataset.close)));
document.querySelectorAll(".dialog-backdrop").forEach(d=>d.addEventListener("click",e=>{if(e.target===d)closeDialog(d.id);}));
$("authSwitch").addEventListener("click",()=>setAuthMode($("authForm").dataset.mode!=="signup"));
$("authForgotPassword").addEventListener("click",()=>{
  $("resetEmail").value=$("authEmail").value.trim();
  $("authForm").hidden=true;$("authSwitch").hidden=true;$("otpForm").hidden=true;
  $("resetRequestForm").hidden=false;$("passwordRecoveryForm").hidden=true;
  $("authTitle").textContent=authCopy("මුරපදය නැවත සකස් කරන්න","Reset your password");
  $("authHelp").textContent=authCopy("ඔබගේ ගිණුමට සම්බන්ධ Email ලිපිනය ඇතුළත් කරන්න. සබැඳියක් එවන්නම්.","Enter the email address linked to your account. We\'ll send a reset link.");
  $("resetEmailText").textContent=authCopy("විද්‍යුත් තැපෑල","Email address");
  $("authMessage").textContent="";
  updateAuthCopy();
});
$("resetRequestForm").addEventListener("submit",async event=>{
  event.preventDefault();
  if(!supabaseClient){$("authMessage").textContent=authCopy("දත්ත සම්බන්ධතාවය සූදානම් නැහැ.","The account service is unavailable.");return;}
  const email=$("resetEmail").value.trim();
  if(!email){$("authMessage").textContent=authCopy("Email ලිපිනය ඇතුළත් කරන්න.","Enter your email address.");return;}
  const submit=$("resetRequestSubmit");submit.disabled=true;
  $("authMessage").textContent=authCopy("කේතය යවමින්...","Sending the code...");
  try{
    const {error}=await supabaseClient.auth.resetPasswordForEmail(email);
    if(error)throw error;
    pendingRecoveryEmail=email;
    $("resetRequestForm").hidden=true;$("resetOtpForm").hidden=false;
    $("resetOtpToken").value="";$("resetOtpPassword").value="";$("resetOtpPasswordConfirm").value="";
    $("authTitle").textContent=authCopy("Email කේතය ඇතුළත් කරන්න","Enter your email code");
    $("authHelp").textContent=authCopy("Email එකට ලැබුණු ඉලක්කම් 6ක කේතය සහ අලුත් මුරපදය ඇතුළත් කරන්න.","Enter the 6-digit code sent to your email and choose a new password.");
    updateAuthCopy();
    $("authMessage").textContent=authCopy("ඔබගේ Email එකට කේතයක් එවා තිබේ නම්, එය මෙහි ඇතුළත් කරන්න.","If an account exists for this email, a code has been sent. Enter it here.");
  }catch(error){
    console.error("Password reset request failed:",error);
    $("authMessage").textContent=authCopy("කේතය යැවීමට නොහැකි වුණා. ටික වේලාවකින් නැවත උත්සාහ කරන්න.","Unable to send the code. Please try again shortly.");
  }finally{submit.disabled=false;}
});
$("resetRequestBack").addEventListener("click",()=>{
  $("authEmail").value=$("resetEmail").value;
  setAuthMode(false);
});
$("resetOtpBack").addEventListener("click",()=>{
  $("resetEmail").value=pendingRecoveryEmail;
  $("resetOtpForm").hidden=true;$("resetRequestForm").hidden=false;
  $("authTitle").textContent=authCopy("මුරපදය නැවත සකස් කරන්න","Reset your password");
  $("authHelp").textContent=authCopy("ඔබගේ ගිණුමට සම්බන්ධ Email ලිපිනය ඇතුළත් කරන්න. කේතයක් එවන්නම්.","Enter the email address linked to your account. We'll send a verification code.");
  $("authMessage").textContent="";
});
$("resetOtpForm").addEventListener("submit",async event=>{
  event.preventDefault();
  const token=$("resetOtpToken").value.trim();
  const password=$("resetOtpPassword").value;
  const confirm=$("resetOtpPasswordConfirm").value;
  if(!/^\\d{6}$/.test(token)){$("authMessage").textContent=authCopy("ඉලක්කම් 6ක කේතය ඇතුළත් කරන්න.","Enter the 6-digit code.");return;}
  if(password.length<8){$("authMessage").textContent=authCopy("මුරපදය අවම වශයෙන් අකුරු 8ක් විය යුතුයි.","The password must be at least 8 characters.");return;}
  if(password!==confirm){$("authMessage").textContent=authCopy("මුරපද දෙක ගැළපෙන්නේ නැහැ.","The passwords do not match.");return;}
  const submit=$("resetOtpSubmit");submit.disabled=true;
  $("authMessage").textContent=authCopy("කේතය පරීක්ෂා කරමින්...","Verifying code...");
  try{
    const {error:verifyError}=await supabaseClient.auth.verifyOtp({email:pendingRecoveryEmail,token,type:"recovery"});
    if(verifyError)throw verifyError;
    $("authMessage").textContent=authCopy("මුරපදය සුරකිමින්...","Saving your password...");
    const {data,error}=await supabaseClient.auth.updateUser({password});
    if(error)throw error;
    pendingRecoveryEmail="";$("resetOtpForm").reset();
    setAuthUI(data.user||currentUser);closeDialog("authDialog");
    showNotice(authCopy("මුරපදය සාර්ථකව වෙනස් කළා.","Your password has been updated."));
  }catch(error){
    console.error("Password recovery OTP failed:",error);
    $("authMessage").textContent=authCopy("කේතය වැරදියි හෝ කල් ඉකුත් වී ඇත. අලුත් කේතයක් ඉල්ලා නැවත උත්සාහ කරන්න.","The code is invalid or expired. Request a new code and try again.");
  }finally{submit.disabled=false;}
});
$("passwordRecoveryForm").addEventListener("submit",async event=>{
  event.preventDefault();
  const password=$("recoveryPassword").value,confirm=$("recoveryPasswordConfirm").value;
  if(password.length<8){$("authMessage").textContent=authCopy("මුරපදය අවම වශයෙන් අකුරු 8ක් විය යුතුයි.","The password must be at least 8 characters.");return;}
  if(password!==confirm){$("authMessage").textContent=authCopy("මුරපද දෙක ගැළපෙන්නේ නැහැ.","The passwords do not match.");return;}
  const submit=$("recoverySubmit");submit.disabled=true;
  $("authMessage").textContent=authCopy("මුරපදය සුරකිමින්...","Saving your password...");
  try{
    const {data,error}=await supabaseClient.auth.updateUser({password});
    if(error)throw error;
    $("recoveryPassword").value="";$("recoveryPasswordConfirm").value="";
    setAuthUI(data.user||currentUser);
    closeDialog("authDialog");
    showNotice(authCopy("මුරපදය සාර්ථකව වෙනස් කළා.","Your password has been updated."));
  }catch(error){
    console.error("Password update failed:",error);
    $("authMessage").textContent=authCopy("මුරපදය වෙනස් කිරීමට නොහැකි වුණා. නැවත සබැඳියක් ඉල්ලා උත්සාහ කරන්න.","Unable to update the password. Request a new reset link and try again.");
  }finally{submit.disabled=false;}
});
$("authForm").addEventListener("submit",async e=>{
  e.preventDefault();if(!supabaseClient){$("authMessage").textContent="දත්ත සම්බන්ධතාවය සූදානම් නැහැ.";return;}
  const email=$("authEmail").value.trim(),password=$("authPassword").value,signup=$("authForm").dataset.mode==="signup";
  $("authSubmit").disabled=true;$("authMessage").textContent="කරුණාකර රැඳී සිටින්න...";
  try{
    if(signup){
      const {data,error}=await supabaseClient.auth.signUp({email,password,options:{data:{display_name:$("authName").value.trim()}}});
      if(error)throw error;
      if(data.session){setAuthUI(data.user);$("authMessage").textContent="ගිණුම සාර්ථකව සාදා ඇත.";}
      else{
        $("authPassword").value="";
        pendingSignupEmail=email;
        $("authForm").hidden=true;$("authSwitch").hidden=true;$("otpForm").hidden=false;
        $("otpToken").value="";
        $("authTitle").textContent="Email කේතය තහවුරු කරන්න";
        $("authHelp").textContent=email+" ලිපිනයට යැවූ ඉලක්කම් 8ක කේතය ඇතුළත් කරන්න.";
        $("authMessage").textContent="ඔබගේ Email එකට තහවුරු කිරීමේ කේතයක් යැව්වා.";
        $("otpToken").focus();
      }
    }else{
      const {data,error}=await supabaseClient.auth.signInWithPassword({email,password});if(error)throw error;
      setAuthUI(data.user);$("authMessage").textContent="සාර්ථකව පිවිසුණා.";
    }
  }catch(err){$("authMessage").textContent=err.message||"දෝෂයක් ඇතිවුණා.";}
  finally{$("authSubmit").disabled=false;}
});
$("otpForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const token=$("otpToken").value.trim();
  if(!pendingSignupEmail||!/^[0-9]{8}$/.test(token)){ $("authMessage").textContent="නිවැරදි ඉලක්කම් 8ක කේතය ඇතුළත් කරන්න.";return;}
  $("otpSubmit").disabled=true;$("otpResend").disabled=true;$("authMessage").textContent="කේතය පරීක්ෂා කරමින්...";
  try{
    const {data,error}=await supabaseClient.auth.verifyOtp({email:pendingSignupEmail,token,type:"email"});
    if(error)throw error;
    pendingSignupEmail="";
    setAuthUI(data.user);
    $("authMessage").textContent="Email එක තහවුරු වුණා. ඔබගේ ගිණුම සාර්ථකව සකස් කළා.";
  }catch(err){$("authMessage").textContent=err.message||"කේතය තහවුරු කිරීමට නොහැකි වුණා.";}
  finally{$("otpSubmit").disabled=false;$("otpResend").disabled=false;}
});
$("otpResend").addEventListener("click",async()=>{
  if(!pendingSignupEmail)return;
  $("otpResend").disabled=true;$("authMessage").textContent="නව කේතයක් යවමින්...";
  try{
    const {error}=await supabaseClient.auth.resend({type:"signup",email:pendingSignupEmail});
    if(error)throw error;
    $("authMessage").textContent="නව තහවුරු කිරීමේ කේතයක් යැව්වා.";
  }catch(err){$("authMessage").textContent=err.message||"නව කේතය යැවීමට නොහැකි වුණා.";}
  finally{$("otpResend").disabled=false;}
});
$("otpBack").addEventListener("click",()=>{
  $("otpForm").hidden=true;$("authForm").hidden=false;$("authSwitch").hidden=false;
  $("authTitle").textContent="ගිණුමට පිවිසෙන්න";$("authHelp").textContent="ඔබගේ ගිණුමට පිවිසෙන්න හෝ අලුත් ගිණුමක් සාදන්න.";
  $("authMessage").textContent="";pendingSignupEmail="";
});
$("myListingsButton").addEventListener("click",showMyListings);
$("myFavoritesButton").addEventListener("click",()=>{closeDialog("authDialog");showFavorites();});
$("favoritesContent").addEventListener("click",async event=>{const open=event.target.closest("[data-open-favorite]");if(open){const item=favoriteListings.find(x=>String(x.id)===String(open.dataset.openFavorite));if(item)openListingDetails(item.id);return;}const remove=event.target.closest("[data-remove-favorite]");if(remove){await toggleFavorite(remove.dataset.removeFavorite);await loadFavorites();}});
$("myProfileButton").addEventListener("click",openMyProfile);
$("dashboardProfileButton").addEventListener("click",()=>{closeDialog("dashboardDialog");openMyProfile();});
$("reportForm").addEventListener("submit",async event=>{
 event.preventDefault();
 if(!currentUser||!activeReportListingId||!supabaseClient)return;
 const submit=$("reportSubmit");submit.disabled=true;$("reportMessage").textContent="වාර්තාව යවමින්...";
 const {error}=await supabaseClient.from("listing_reports").insert({
  listing_id:activeReportListingId,reporter_id:currentUser.id,
  reason:$("reportReason").value,details:$("reportDetails").value.trim()
 });
 submit.disabled=false;
 if(error){
  console.error("Listing report submit failed:",error);
  $("reportMessage").textContent=error.code==="23505"?"ඔබ මෙම දැන්වීම දැනටමත් වාර්තා කර තිබෙනවා.":"වාර්තාව යැවීමට නොහැකි වුණා. නැවත උත්සාහ කරන්න.";
  return;
 }
 closeDialog("reportDialog");showNotice("ඔබගේ වාර්තාව පරිපාලක පරීක්ෂාව සඳහා යොමු කළා.");
 activeReportListingId=null;
});
$("sellerVerificationForm").addEventListener("submit",submitSellerVerification);
$("profileForm").addEventListener("submit",async event=>{
 event.preventDefault();if(!currentUser||!supabaseClient)return;
 const phone=$("profilePhone").value.trim();
 if(phone&&!/^[+]?[0-9][0-9 ()-]{7,18}$/.test(phone)){$("profileMessage").textContent="නිවැරදි දුරකථන අංකයක් ඇතුළත් කරන්න.";return;}
 const payload={id:currentUser.id,display_name:$("profileDisplayName").value.trim(),phone:phone||null,district:$("profileDistrict").value||null,city:$("profileCity").value.trim()||null,bio:$("profileBio").value.trim(),is_public:$("profileIsPublic").checked,updated_at:new Date().toISOString()};
 const button=$("profileSaveButton");button.disabled=true;$("profileMessage").textContent="පැතිකඩ සුරකිමින්...";
 const {error}=await supabaseClient.from("profiles").upsert(payload,{onConflict:"id"});
 button.disabled=false;
 if(error){console.error("Profile save error:",error);$("profileMessage").textContent="පැතිකඩ සුරැකීමට නොහැකි වුණා. නැවත උත්සාහ කරන්න.";return;}
 $("profileMessage").textContent="ඔබගේ පැතිකඩ සාර්ථකව සුරැකුණා.";
 });
 $("headerMyListingsButton").addEventListener("click",showMyListings);
$("headerMyFavoritesButton").addEventListener("click",showFavorites);
$("myListingsContent").addEventListener("click",async event=>{
 const edit=event.target.closest("[data-edit-listing]");if(edit){openEditListing(edit.dataset.editListing);return;}
 const remove=event.target.closest("[data-delete-listing]");if(!remove)return;
 const item=dashboardListings.find(x=>String(x.id)===String(remove.dataset.deleteListing));if(!item)return;
 if(!window.confirm("මෙම දැන්වීම ස්ථිරවම මකා දමන්නද?"))return;
 remove.disabled=true;
 const {data,error}=await supabaseClient.from("listings").delete().eq("id",item.id).eq("user_id",currentUser.id).select("id").single();
 if(error||!data){console.error("Listing delete failed:",error);$("dashboardMessage").textContent="දැන්වීම මකා දැමීමට නොහැකි වුණා. නැවත උත්සාහ කරන්න.";remove.disabled=false;return;}
 const paths=listingImagePaths(item);if(paths.length){const {error:imageError}=await supabaseClient.storage.from("listing-images").remove(paths);if(imageError)console.error("Listing image cleanup failed:",imageError);}
 $("dashboardMessage").textContent="දැන්වීම මකා දැමුවා.";await loadMyListings();await loadLiveListings();
});
$("editListingForm").addEventListener("submit",async event=>{
 event.preventDefault();if(!currentUser||!supabaseClient)return;
 const id=$("editListingId").value,submit=$("editListingSubmit"),files=Array.from($("editListingImages")?.files||[]);
 if(editListingPhotoPaths.length+files.length>5){$("editListingMessage").textContent=currentLanguage==="en"?"Choose up to 5 photos in total.":"ඡායාරූප 5ක් දක්වා පමණක් තෝරන්න.";return;}
 if(files.some(file=>!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>5*1024*1024)){$("editListingMessage").textContent=currentLanguage==="en"?"Choose JPG, PNG or WEBP photos, maximum 5 MB each.":"JPG, PNG හෝ WEBP ඡායාරූප තෝරන්න. එකක් උපරිම 5 MB.";return;}
 submit.disabled=true;$("editListingMessage").textContent=currentLanguage==="en"?"Saving changes...":"වෙනස්කම් සුරකිමින්...";
 const uploadedPaths=[];let listingSaved=false;
 try{
  for(const file of files){
   const ext=file.type==="image/jpeg"?"jpg":file.type==="image/png"?"png":"webp";
   const path=currentUser.id+"/"+crypto.randomUUID()+"."+ext;
   const {error:uploadError}=await supabaseClient.storage.from("listing-images").upload(path,file,{contentType:file.type,cacheControl:"3600",upsert:false});
   if(uploadError)throw uploadError;uploadedPaths.push(path);
  }
  const nextPaths=[...editListingPhotoPaths,...uploadedPaths];
  const payload={title:$("editListingTitle").value.trim(),description:$("editListingDescription").value.trim(),price:Number($("editListingPrice").value),category:$("editListingCategory").value,district:$("editListingDistrict").value,city:$("editListingCity").value.trim(),contact_phone:$("editListingPhone").value.trim(),subcategory:$("editListingSubcategory").value,image_paths:nextPaths,image_path:nextPaths[0]||null,status:"pending",updated_at:new Date().toISOString()};
  const {data,error}=await supabaseClient.from("listings").update(payload).eq("id",id).eq("user_id",currentUser.id).select("id").single();
  if(error||!data)throw error||new Error("Listing update returned no row.");
  listingSaved=true;
 }catch(error){
  if(!listingSaved&&uploadedPaths.length){const {error:cleanupError}=await supabaseClient.storage.from("listing-images").remove(uploadedPaths);if(cleanupError)console.error("New listing photo cleanup failed:",cleanupError);}
  console.error("Listing update failed:",error);$("editListingMessage").textContent=currentLanguage==="en"?"Could not save changes or photos. Please try again.":"වෙනස්කම් හෝ ඡායාරූප සුරැකීමට නොහැකි වුණා. නැවත උත්සාහ කරන්න.";
  submit.disabled=false;return;
 }
 const removedPaths=editListingOriginalPhotoPaths.filter(path=>!editListingPhotoPaths.includes(path));
 if(removedPaths.length){const {error:removeError}=await supabaseClient.storage.from("listing-images").remove(removedPaths);if(removeError)console.error("Removed listing photo cleanup failed:",removeError);}
 submit.disabled=false;closeDialog("editListingDialog");showNotice(currentLanguage==="en"?"Changes saved. The listing was sent for admin review again.":"වෙනස්කම් සුරැකුණා. දැන්වීම නැවත පරීක්ෂාවට යොමු කළා.");await loadLiveListings();await showMyListings();
});

$("signOutButton").addEventListener("click",async()=>{const {error}=await supabaseClient.auth.signOut();if(error){$("authMessage").textContent=error.message;return;}setAuthUI(null);closeDialog("authDialog");showNotice("ඔබ ගිණුමෙන් පිටවුණා.");});
function previewListingPhotos(){const files=Array.from($("listingImage").files||[]),box=$("listingImagePreview");box.innerHTML="";if(files.length>5){$("listingImage").value="";box.hidden=true;$("listingMessage").textContent="ඡායාරූප 5ක් පමණක් තෝරන්න.";return;}for(const file of files){if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>5*1024*1024){$("listingImage").value="";box.hidden=true;$("listingMessage").textContent="JPG, PNG හෝ WEBP ඡායාරූප තෝරන්න. එකක් උපරිම 5 MB.";return;}const card=document.createElement("div");card.className="photo-preview-item";const img=document.createElement("img");img.src=URL.createObjectURL(file);img.alt=file.name;const name=document.createElement("span");name.textContent=file.name;card.append(img,name);box.append(card);}box.hidden=!files.length;$("listingMessage").textContent="";}
$("listingImage").addEventListener("change",previewListingPhotos);
$("listingForm").addEventListener("submit",async e=>{
 e.preventDefault();if(!currentUser){closeDialog("listingDialog");openDialog("authDialog");return;}if(!supabaseClient){$("listingMessage").textContent="දත්ත සම්බන්ධතාවය සූදානම් නැහැ.";return;}
 const files=Array.from($("listingImage").files||[]);if(files.length>5||files.some(f=>!["image/jpeg","image/png","image/webp"].includes(f.type)||f.size>5*1024*1024)){$("listingMessage").textContent="ඡායාරූප 5ක් දක්වා තෝරන්න. එකක් උපරිම 5 MB.";return;}
 $("listingSubmit").disabled=true;$("listingMessage").textContent="ඡායාරූප Upload කරමින්...";
 const uploadedPaths=[];
 try{
  for(const file of files){const ext=file.type==="image/jpeg"?"jpg":file.type==="image/png"?"png":"webp",path=currentUser.id+"/"+crypto.randomUUID()+"."+ext;const {error}=await supabaseClient.storage.from("listing-images").upload(path,file,{contentType:file.type,cacheControl:"3600",upsert:false});if(error)throw error;uploadedPaths.push(path);}
  const payload={user_id:currentUser.id,title:$("listingTitle").value.trim(),description:$("listingDescription").value.trim(),price:Number($("listingPrice").value),category:$("listingCategory").value,subcategory:$("listingSubcategory").value,district:$("listingDistrict").value,city:$("listingCity").value.trim(),contact_phone:$("listingPhone").value.trim(),image_path:uploadedPaths[0]||null,image_paths:uploadedPaths,status:"pending"};
  const {error}=await supabaseClient.from("listings").insert(payload);if(error)throw error;
  $("listingForm").reset();$("listingImagePreview").innerHTML="";$("listingImagePreview").hidden=true;$("listingMessage").textContent="දැන්වීම පරීක්ෂාව සඳහා යොමු කළා. අනුමත වූ පසු වෙබ් අඩවියේ පෙන්වයි.";
 }catch(err){if(uploadedPaths.length){const {error}=await supabaseClient.storage.from("listing-images").remove(uploadedPaths);if(error)console.error("Image cleanup failed:",error);}console.error("Listing submission failed:",err);$("listingMessage").textContent="දැන්වීම යොමු කිරීමට නොහැකි වුණා. නැවත උත්සාහ කරන්න.";}
 finally{$("listingSubmit").disabled=false;}
});
if(supabaseClient){
  supabaseClient.auth.getSession().then(({data})=>setAuthUI(data.session?.user||null));
  supabaseClient.auth.onAuthStateChange((event,session)=>{
    setAuthUI(session?.user||null);
    if(event==="PASSWORD_RECOVERY"&&session?.user)showPasswordRecoveryForm();
  });
  loadLiveListings();
}else{
  setAuthUI(null);
  console.error("Supabase configuration or SDK is missing.");
}
setLanguage(currentLanguage);
$("currentYear").textContent=new Date().getFullYear();
renderListings();
