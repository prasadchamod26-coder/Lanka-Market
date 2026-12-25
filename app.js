const listings = [
  {id:1,title:"Toyota Aqua 2015 — හොඳ තත්ත්වයේ",price:6850000,category:"vehicles",district:"Colombo",place:"Nugegoda",icon:"🚗",time:"අද"},
  {id:2,title:"පර්චස් 10ක ඉඩම — ප්‍රධාන මාර්ගයට ආසන්නව",price:1850000,category:"property",district:"Hambantota",place:"Beliatta",icon:"🌳",time:"ඊයේ"},
  {id:3,title:"Samsung Galaxy A55 5G — 256GB",price:89500,category:"electronics",district:"Gampaha",place:"Kadawatha",icon:"📱",time:"දින 2කට පෙර"},
  {id:4,title:"නවීන Sofa set එකක් — හොඳ තත්ත්වයේ",price:125000,category:"home",district:"Galle",place:"Galle",icon:"🛋️",time:"දින 2කට පෙර"},
  {id:5,title:"අලුත්ම කාන්තා Handbag එක",price:4500,category:"fashion",district:"Kandy",place:"Kandy",icon:"👜",time:"දින 3කට පෙර"},
  {id:6,title:"අත් ට්‍රැක්ටරය — කෘෂිකාර්මික වැඩ සඳහා",price:235000,category:"agriculture",district:"Matara",place:"Akuressa",icon:"🚜",time:"දින 3කට පෙර"},
  {id:7,title:"HP Laptop — Core i5, 8GB RAM",price:145000,category:"electronics",district:"Colombo",place:"Maharagama",icon:"💻",time:"දින 4කට පෙර"},
  {id:8,title:"කුඩා නිවසක් සමඟ පර්චස් 12ක ඉඩම",price:9750000,category:"property",district:"Hambantota",place:"Walasmulla",icon:"🏡",time:"දින 5කට පෙර"}
];

const translations = {
  si:{
    navCategories:"කාණ්ඩ",navExplore:"දැන්වීම් බලන්න",navHow:"භාවිතා කරන හැටි",postAd:"+ දැන්වීමක් පළ කරන්න",
    heroEyebrow:"ශ්‍රී ලංකාව පුරා මිලදී ගන්න • විකුණන්න",heroTitle:'ඔබට අවශ්‍ය දේ<br><span>එකම තැනකින්.</span>',heroText:"වාහන, ඉඩම්, ඉලෙක්ට්‍රොනික උපකරණ සහ තවත් බොහෝ දේ — සරලව සොයාගන්න.",
    searchLabel:"සොයන්න",searchPlaceholder:"ඔබ සොයන්නේ කුමක්ද?",districtLabel:"දිස්ත්‍රික්කය",allSriLanka:"මුළු ශ්‍රී ලංකාවම",searchButton:"සොයන්න",freeNote:"දැන්වීම් පළ කිරීම නොමිලේ",
    browseEyebrow:"සොයාගන්න",categoryTitle:"ප්‍රධාන කාණ්ඩ",allListings:"සියලුම දැන්වීම් →",catAll:"සියල්ල",catProperty:"ඉඩම් හා දේපළ",catVehicles:"වාහන",catElectronics:"ඉලෙක්ට්‍රොනික",catHome:"ගෘහ භාණ්ඩ",catFashion:"ඇඳුම් හා විලාසිතා",catAgriculture:"කෘෂිකර්ම",catOther:"වෙනත්",
    freshEyebrow:"වෙළඳපොළ",latestTitle:"අලුත්ම දැන්වීම්",sortLabel:"පිළිවෙළ",sortNewest:"අලුත්ම පළකිරීම්",sortLow:"අඩුම මිල",sortHigh:"වැඩිම මිල",emptyTitle:"දැන්වීම් හමු වුණේ නැහැ",emptyText:"වෙනත් වචනයක් හෝ කාණ්ඩයක් භාවිතා කර සොයන්න.",resetButton:"සියල්ල පෙන්වන්න",demoDisclaimer:"මෙහි දැක්වෙන්නේ වෙබ් අඩවියේ ආකෘතිය පෙන්වීමට එක් කළ උදාහරණ දැන්වීම් පමණි.",
    simpleEyebrow:"සරලයි • පහසුයි",howTitle:"Lanka Market භාවිතා කරන්නේ මෙහෙමයි",stepOneTitle:"සොයන්න",stepOneText:"ඔබට අවශ්‍ය භාණ්ඩය හෝ සේවාව සොයාගන්න.",stepTwoTitle:"තොරතුරු බලන්න",stepTwoText:"දැන්වීමේ විස්තර සහ ස්ථානය පරීක්ෂා කරන්න.",stepThreeTitle:"විකුණුම්කරු අමතන්න",stepThreeText:"විකුණුම්කරු සමඟ සෘජුව සම්බන්ධ වන්න.",footerTag:"ශ්‍රී ලංකාවේ වෙළඳපොළ",footerRights:"සියලු හිමිකම් ඇවිරිණි.",footerNote:"ආරක්ෂිතව ගනුදෙනු කරන්න."
  },
  en:{
    navCategories:"Categories",navExplore:"Browse listings",navHow:"How it works",postAd:"+ Post an ad",
    heroEyebrow:"Buy • Sell across Sri Lanka",heroTitle:'Find what you need<br><span>all in one place.</span>',heroText:"Discover vehicles, property, electronics and much more — simply.",
    searchLabel:"Search",searchPlaceholder:"What are you looking for?",districtLabel:"District",allSriLanka:"All Sri Lanka",searchButton:"Search",freeNote:"Posting an ad is free",
    browseEyebrow:"Explore",categoryTitle:"Popular categories",allListings:"All listings →",catAll:"All",catProperty:"Property",catVehicles:"Vehicles",catElectronics:"Electronics",catHome:"Home & furniture",catFashion:"Fashion",catAgriculture:"Agriculture",catOther:"Other",
    freshEyebrow:"Marketplace",latestTitle:"Latest listings",sortLabel:"Sort",sortNewest:"Newest first",sortLow:"Lowest price",sortHigh:"Highest price",emptyTitle:"No listings found",emptyText:"Try another keyword or category.",resetButton:"Show all listings",demoDisclaimer:"These are sample listings added to demonstrate the website layout.",
    simpleEyebrow:"Simple • Easy",howTitle:"How to use Lanka Market",stepOneTitle:"Search",stepOneText:"Find the item or service you need.",stepTwoTitle:"Check details",stepTwoText:"Review the listing details and location.",stepThreeTitle:"Contact the seller",stepThreeText:"Get in touch with the seller directly.",footerTag:"Sri Lanka's marketplace",footerRights:"All rights reserved.",footerNote:"Trade safely."
  }
};

let activeCategory = "all";
let currentLanguage = "si";
let noticeTimer;

const grid = document.getElementById("listingGrid");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const districtSelect = document.getElementById("districtSelect");
const sortSelect = document.getElementById("sortSelect");

function formatPrice(value){
  return "Rs. " + new Intl.NumberFormat("en-LK").format(value);
}

function renderListings(){
  const term = searchInput.value.trim().toLocaleLowerCase();
  const district = districtSelect.value;
  let filtered = listings.filter(item => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesDistrict = district === "all" || item.district === district;
    const matchesTerm = !term || [item.title,item.place,item.district,item.category].join(" ").toLocaleLowerCase().includes(term);
    return matchesCategory && matchesDistrict && matchesTerm;
  });

  if(sortSelect.value === "price-low") filtered.sort((a,b)=>a.price-b.price);
  if(sortSelect.value === "price-high") filtered.sort((a,b)=>b.price-a.price);
  if(sortSelect.value === "newest") filtered.sort((a,b)=>a.id-b.id);

  grid.innerHTML = filtered.map(item => `
    <article class="listing-card">
      <div class="listing-art" data-category="${item.category}" aria-label="Sample listing illustration">
        <span class="sample-tag">${currentLanguage === "si" ? "උදාහරණය" : "SAMPLE"}</span>
        <span aria-hidden="true">${item.icon}</span>
      </div>
      <div class="listing-body">
        <h3 class="listing-title">${escapeHtml(item.title)}</h3>
        <div class="listing-price">${formatPrice(item.price)}</div>
        <div class="listing-meta"><span>⌖ ${escapeHtml(item.place)}</span><span>${escapeHtml(item.time)}</span></div>
      </div>
    </article>`).join("");

  resultCount.textContent = currentLanguage === "si" ? `උදාහරණ දැන්වීම් ${filtered.length}ක්` : `${filtered.length} sample listings`;
  emptyState.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}

function escapeHtml(value){
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}

function showNotice(message){
  const notice = document.getElementById("notice");
  notice.textContent = message;
  notice.classList.add("show");
  window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(()=>notice.classList.remove("show"),3200);
}

function setLanguage(language){
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if(translations[language][key]) element.innerHTML = translations[language][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    if(translations[language][key]) element.placeholder = translations[language][key];
  });
  document.getElementById("languageToggle").textContent = language === "si" ? "EN" : "සිං";
  renderListings();
}

document.getElementById("categoryGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if(!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".category-card").forEach(card => card.classList.toggle("active",card === button));
  renderListings();
  document.getElementById("listings").scrollIntoView({behavior:"smooth",block:"start"});
});

document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  renderListings();
  document.getElementById("listings").scrollIntoView({behavior:"smooth",block:"start"});
});

searchInput.addEventListener("input",renderListings);
districtSelect.addEventListener("change",renderListings);
sortSelect.addEventListener("change",renderListings);

document.getElementById("resetFilters").addEventListener("click",()=>{
  activeCategory = "all";
  searchInput.value = "";
  districtSelect.value = "all";
  document.querySelectorAll(".category-card").forEach(card=>card.classList.toggle("active",card.dataset.category==="all"));
  renderListings();
});

document.getElementById("languageToggle").addEventListener("click",()=>{
  setLanguage(currentLanguage === "si" ? "en" : "si");
});

document.getElementById("postAdButton").addEventListener("click",()=>{
  showNotice(currentLanguage === "si"
    ? "දැන්වීම් පළ කිරීමේ ගිණුම් පහසුකම Phase 2 හිදී එක් කරනු ඇත."
    : "Seller accounts and ad posting will be added in Phase 2.");
});

document.getElementById("currentYear").textContent = new Date().getFullYear();
renderListings();