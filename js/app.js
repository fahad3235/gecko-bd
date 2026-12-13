"use strict";
/* Gecko BD — offline bilingual guide. Data: Banglapedia "Lizard" (5 gekkonids of BD,
   sizes = body+tail c. cm), Dhaka University campus survey 2017-2020, IUCN/CITES for tokay,
   Daily Star 2013 on illegal tokay trade. No prices, no contacts, no network. */
const SPECIES=[
{id:"tokay",en:"Tokay Gecko",bn:"তক্ষক",local:"tokkhak / shanda",sci:"Gekko gecko",cm:20,place:"tree",call:"loud",skin:"warty",
 habitatEn:"Tree holes, crevices and dark places; also old buildings. Largest of Bangladesh's gekkonids, soft warty skin.",
 habitatBn:"গাছের খোঁড়ল, ফাটল ও অন্ধকার জায়গা; পুরনো বাড়িতেও। বাংলাদেশের গেকোদের মধ্যে সবচেয়ে বড়, নরম আঁচিল-ঢাকা ত্বক।",
 noteEn:"Famous loud 'tuck-too' call. IUCN Least Concern globally, but CITES Appendix II (international trade needs permits) and trading wild geckos is punishable under BD's Wildlife Act 2012. Subspecies G. g. azhari is reported only from Bangladesh.",
 noteBn:"বিখ্যাত জোরে 'তক্ষক' ডাক। বিশ্বে IUCN Least Concern, তবে CITES Appendix II-ভুক্ত (আন্তর্জাতিক বাণিজ্যে অনুমতি লাগে) এবং বন্য গেকো কেনাবেচা বাংলাদেশের বন্যপ্রাণী আইন ২০১২ অনুযায়ী শাস্তিযোগ্য। G. g. azhari উপপ্রজাতি শুধু বাংলাদেশেই পাওয়া যায় বলে জানা যায়।"},
{id:"frenatus",en:"Common House Gecko",bn:"সাধারণ টিকটিকি",local:"tiktiki",sci:"Hemidactylus frenatus",cm:13,place:"wall",call:"thik",skin:"smooth",
 habitatEn:"Walls of homes everywhere — the classic tiktiki by the light, hunting night insects. Yellowish; males call loudly, females give low 'thik thik' calls (Banglapedia).",
 habitatBn:"সব বাড়ির দেয়ালে — বাতির পাশের চেনা টিকটিকি, রাতের পোকা ধরে। হলদেটে; পুরুষ জোরে ডাকে, স্ত্রী আস্তে 'ঠিক ঠিক' ডাকে (বাংলাপিডিয়া)।",
 noteEn:"Most abundant reptile in the 2017–2020 Dhaka University campus survey (140 records, 40.82% of reptiles). Exclusively nocturnal.",
 noteBn:"২০১৭–২০২০ ঢাকা বিশ্ববিদ্যালয় ক্যাম্পাস জরিপে সবচেয়ে বেশি পাওয়া সরীসৃপ (১৪০টি রেকর্ড, সরীসৃপের ৪০.৮২%)। সম্পূর্ণ নিশাচর।"},
{id:"flaviviridis",en:"Yellow-bellied House Gecko",bn:"হলুদ-পেট টিকটিকি",local:"tiktiki",sci:"Hemidactylus flaviviridis",cm:20,place:"wall",call:"thik",skin:"smooth",
 habitatEn:"Largest and heaviest of the house lizards; common in Rajshahi, Khulna and Barishal divisions (Banglapedia). Close to people in town and village.",
 habitatBn:"ঘরের টিকটিকিদের মধ্যে সবচেয়ে বড় ও ভারী; রাজশাহী, খুলনা ও বরিশাল বিভাগে সাধারণ (বাংলাপিডিয়া)। শহর-গ্রামে মানুষের কাছাকাছি থাকে।",
 noteEn:"About 180 mm total length in a Dhaka study; mainly eats insects, and was once recorded in Keraniganj eating a smaller H. frenatus.",
 noteBn:"ঢাকার এক গবেষণায় মোট দৈর্ঘ্য প্রায় ১৮০ মিমি; প্রধানত পোকা খায়, কেরানীগঞ্জে একবার ছোট H. frenatus খেতে দেখা গেছে।"},
{id:"brookii",en:"Brook's House Gecko",bn:"ব্রুকের টিকটিকি",local:"tiktiki",sci:"Hemidactylus brookii",cm:14,place:"wall",call:"none",skin:"warty",
 habitatEn:"Widely distributed in Bangladesh (Banglapedia). Pale brown with dark spots and many raised tubercles — a rough, warty look.",
 habitatBn:"বাংলাদেশে ব্যাপকভাবে ছড়িয়ে (বাংলাপিডিয়া)। ফ্যাকাশে বাদামি, গাঢ় ছোপ ও অনেক উঁচু আঁচিল — খসখসে চেহারা।",
 noteEn:"Taxonomy caution: 'H. brookii' is a species complex — many Asian records were split into other species in Mahony's 2011 revision, so a photo alone rarely proves this ID.",
 noteBn:"শ্রেণিবিন্যাস সতর্কতা: 'H. brookii' একটি প্রজাতি-জট — Mahony-র ২০১১ সংশোধনে এশিয়ার অনেক রেকর্ড অন্য প্রজাতিতে ভাগ হয়েছে, তাই শুধু ছবিতে এই শনাক্তকরণ প্রায়ই নিশ্চিত হয় না।"},
{id:"bowringii",en:"Bowring's / Oriental Leaf-toed Gecko",bn:"বাউরিংয়ের টিকটিকি",local:"tiktiki",sci:"Hemidactylus bowringii",cm:11,place:"wall",call:"none",skin:"smooth",
 habitatEn:"Small house lizard, usually found east of the Jamuna river (Banglapedia); also forest, plantations and around buildings.",
 habitatBn:"ছোট ঘরের টিকটিকি, সাধারণত যমুনা নদীর পূর্বে পাওয়া যায় (বাংলাপিডিয়া); বন, বাগান ও বাড়ির আশপাশেও থাকে।",
 noteEn:"Light brown with darker spots and a dark streak through the eye. Nocturnal and insect-eating like its relatives.",
 noteBn:"হালকা বাদামি, গাঢ় ছোপ ও চোখের ভেতর দিয়ে গাঢ় দাগ। আত্মীয়দের মতোই নিশাচর ও পোকাখেকো।"}
];
const QUIZ=[
{qEn:"What is the tokay called in Bangla?",qBn:"তক্ষককে বাংলায় কী বলে?",opts:["তক্ষক (tokkhak)","টিকটিকি (tiktiki)","রক্তচোষা (rakto-chusha)","অঞ্জন (anjon)"],a:0},
{qEn:"Which gecko was the most abundant reptile in the Dhaka University campus survey (2017–2020)?",qBn:"ঢাকা বিশ্ববিদ্যালয় ক্যাম্পাস জরিপে (২০১৭–২০২০) সবচেয়ে বেশি পাওয়া সরীসৃপ কোনটি?",opts:["Tokay","Hemidactylus frenatus","Brook's gecko","Bowring's gecko"],a:1},
{qEn:"How long is a tokay (body + tail, Banglapedia)?",qBn:"তক্ষকের দৈর্ঘ্য (দেহ+লেজ, বাংলাপিডিয়া) কত?",opts:["c. 11 cm","c. 13 cm","c. 20 cm","c. 40 cm"],a:2},
{qEn:"The tokay is listed in which CITES appendix?",qBn:"তক্ষক CITES-এর কোন তালিকায় আছে?",opts:["Appendix I","Appendix II","Appendix III","Not listed"],a:1},
{qEn:"Trading wild geckos in Bangladesh is…",qBn:"বাংলাদেশে বন্য গেকো কেনাবেচা…",opts:["Legal with a shop licence","Punishable under the Wildlife Act 2012","Legal in winter","Unregulated"],a:1},
{qEn:"What do house geckos mainly eat?",qBn:"ঘরের টিকটিকি প্রধানত কী খায়?",opts:["Rice","Leaves","Insects","Fish"],a:2},
{qEn:"H. flaviviridis is common in which divisions (Banglapedia)?",qBn:"H. flaviviridis কোন বিভাগগুলোতে সাধারণ (বাংলাপিডিয়া)?",opts:["Rajshahi, Khulna, Barishal","Only Sylhet","Only Chattogram","Only Rangpur"],a:0},
{qEn:"House geckos are active mainly…",qBn:"টিকটিকি প্রধানত সক্রিয়…",opts:["At noon","At night","At dawn only","All day equally"],a:1},
{qEn:"The female H. frenatus call is described as…",qBn:"স্ত্রী H. frenatus-এর ডাক কেমন বলা হয়েছে?",opts:["Loud 'tuck-too'","Low 'thik thik'","A whistle","Silent always"],a:1},
{qEn:"Why is a photo ID of 'H. brookii' uncertain?",qBn:"'H. brookii'-এর ছবি-শনাক্তকরণ অনিশ্চিত কেন?",opts:["It is invisible","It is a species complex split by revision","It has no spots","It only lives underground"],a:1}
];
const CHECKS=[
{en:"I will not buy, sell or keep a wild gecko",bn:"আমি বন্য গেকো কিনব, বেচব বা পুষব না"},
{en:"I leave wall geckos alone — they eat night insects",bn:"দেয়ালের টিকটিকিকে ছেড়ে দিই — ওরা রাতের পোকা খায়"},
{en:"I never grab a gecko by the tail",bn:"লেজ ধরে টিকটিকি কখনো ধরি না"},
{en:"I do not believe 'medicinal gecko' price stories",bn:"'ওষুধি গেকো'-র দামের গল্প বিশ্বাস করি না"},
{en:"If one is trapped indoors, I open a window/door and let it leave",bn:"ঘরে আটকে গেলে জানালা/দরজা খুলে বের হতে দিই"},
{en:"I keep insecticide away from gecko hunting spots where possible",bn:"সম্ভব হলে টিকটিকির শিকারের জায়গায় কীটনাশক এড়াই"}
];
const T={
en:{tabs:["Overview","Species","Identify","Coexist","Sightings","Quiz"],search:"Search name / scientific / local…",all:"All places",wall:"Wall / home",tree:"Tree / crevice",favOnly:"Favourites only",empty:"No species match — clear the search or filter.",size:"body+tail c.",identify:"Answer what you saw — get a ranked shortlist, not a false certainty.",place:"Where was it?",call:"Call heard?",loud:"Loud 'tuck-too'",thik:"Soft 'thik thik' / clicking",none:"No call",skin:"Skin look?",warty:"Warty / rough tubercles",smooth:"Smooth",length:"Estimated total length (cm)",go:"Identify",best:"Best matches",disclaimer:"Field shortlist only. House-gecko species often need scale/toe details — record it as 'Hemidactylus sp.' if unsure.",convert:"Length converter",sight:"My sightings",add:"Add sighting",quiz:"Quiz — 10 verified questions",start:"Start quiz",check:"Coexistence checklist",score:"Your score"},
bn:{tabs:["সংক্ষেপ","প্রজাতি","শনাক্তকরণ","সহাবস্থান","দেখার লগ","কুইজ"],search:"নাম / বৈজ্ঞানিক নাম খুঁজুন…",all:"সব জায়গা",wall:"দেয়াল / বাড়ি",tree:"গাছ / ফাটল",favOnly:"শুধু পছন্দের",empty:"কোনো প্রজাতি মিলল না — খোঁজ বা ফিল্টার মুছুন।",size:"দেহ+লেজ প্রায়",identify:"যা দেখেছেন উত্তর দিন — মিথ্যা নিশ্চয়তা নয়, সম্ভাব্য তালিকা পাবেন।",place:"কোথায় ছিল?",call:"ডাক শুনেছেন?",loud:"জোরে 'তক্ষক'",thik:"আস্তে 'ঠিক ঠিক' / ক্লিক",none:"ডাক নেই",skin:"ত্বক কেমন?",warty:"আঁচিল / খসখসে",smooth:"মসৃণ",length:"আনুমানিক মোট দৈর্ঘ্য (সেমি)",go:"শনাক্ত করুন",best:"সবচেয়ে সম্ভাব্য",disclaimer:"এটি মাঠ-পর্যায়ের সংক্ষিপ্ত তালিকা মাত্র। ঘরের টিকটিকির প্রজাতি নিশ্চিত করতে প্রায়ই আঁশ/আঙুলের বিবরণ লাগে — অনিশ্চিত হলে 'Hemidactylus sp.' লিখুন।",convert:"দৈর্ঘ্য রূপান্তর",sight:"আমার দেখার লগ",add:"যোগ করুন",quiz:"কুইজ — ১০টি যাচাই করা প্রশ্ন",start:"কুইজ শুরু",check:"সহাবস্থান চেকলিস্ট",score:"আপনার স্কোর"}
};
function bnNum(v,lang){return lang==="bn"?String(v).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[+d]):String(v);}
function cmToIn(cm){return cm/2.54;} function inToCm(i){return i*2.54;}
function searchSpecies(q,place,favs,favOnly){
 q=(q||"").trim().toLowerCase();
 return SPECIES.filter(s=>(!place||place==="all"||s.place===place)&&(!favOnly||(favs||[]).includes(s.id))&&
  (!q||[s.en,s.bn,s.local,s.sci,s.id].join(" ").toLowerCase().includes(q)));
}
function identify(a){
 return SPECIES.map(s=>{let score=0;const why=[];
  if(a.place&&s.place===a.place){score+=3;why.push("place");}
  if(a.call&&a.call!=="none"&&s.call===a.call){score+=4;why.push("call");}
  if(a.skin&&s.skin===a.skin){score+=2;why.push("skin");}
  if(a.cm>0){const d=Math.abs(s.cm-a.cm);score+=Math.max(0,3-d*0.4);if(d<=2)why.push("size");}
  return{id:s.id,score:Math.round(score*10)/10,why};}).sort((x,y)=>y.score-x.score);
}
function validateSighting(s){
 if(!s||typeof s!=="object")return"not an object";
 if(!SPECIES.some(x=>x.id===s.species)&&s.species!=="unknown")return"unknown species";
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s.date||""))return"bad date";
 if(typeof s.place!=="string"||!s.place.trim()||s.place.length>80)return"bad place";
 if(s.note!=null&&(typeof s.note!=="string"||s.note.length>200))return"bad note";
 return null;
}
function quizScore(answers){let n=0;QUIZ.forEach((q,i)=>{if(answers[i]===q.a)n++;});return n;}
if(typeof module!=="undefined")module.exports={SPECIES,QUIZ,CHECKS,T,bnNum,cmToIn,inToCm,searchSpecies,identify,validateSighting,quizScore};

if(typeof document!=="undefined"){
let lang=localStorage.getItem("gecko-lang")||"en";
let favs=JSON.parse(localStorage.getItem("gecko-favs")||"[]");
let sightings=JSON.parse(localStorage.getItem("gecko-sightings")||"[]");
let best=+(localStorage.getItem("gecko-best")||0);
const $=id=>document.getElementById(id), esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const views=["overview","species","identify","coexist","sightings","quiz"];let cur="overview";
function save(){localStorage.setItem("gecko-lang",lang);localStorage.setItem("gecko-favs",JSON.stringify(favs));localStorage.setItem("gecko-sightings",JSON.stringify(sightings));}
function renderTabs(){$("tabs").innerHTML=T[lang].tabs.map((t,i)=>`<button role="tab" aria-selected="${views[i]===cur}" data-v="${views[i]}">${t}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{cur=b.dataset.v;render();});
 $("langBtn").textContent=lang==="en"?"বাংলা":"English";document.documentElement.lang=lang==="bn"?"bn":"en";}
function spName(s){return lang==="bn"?s.bn:s.en;}
function overview(){
 const max=Math.max(...SPECIES.map(s=>s.cm));
 $("view-overview").innerHTML=`<div class="grid">
 <div class="card"><h3>${lang==="bn"?"৫টি গেকো, একটি দেয়াল":"5 geckos, one wall"}</h3><p>${lang==="bn"?"বাংলাপিডিয়া বাংলাদেশে গেকোনিডি পরিবারের ৫টি প্রজাতি তালিকাভুক্ত করে — তক্ষক ও চারটি ঘরের টিকটিকি।":"Banglapedia lists 5 gekkonid species for Bangladesh — the tokay and four house geckos (tiktiki)."}</p><p class="muted">${lang==="bn"?"আধুনিক শ্রেণিবিন্যাসে তালিকা বদলাতে পারে; অ্যাপে সেই অনিশ্চয়তা লুকানো হয়নি।":"Modern taxonomy may revise the list; this app shows that uncertainty instead of hiding it."}</p></div>
 <div class="card"><h3>${lang==="bn"?"রাতের পোকা-শিকারি":"Night insect hunters"}</h3><p>${lang==="bn"?"টিকটিকি নিশাচর ও পোকাখেকো — বাতির আশপাশে মশা-মাছি ধরে। ঢাকা বিশ্ববিদ্যালয় জরিপে H. frenatus ছিল সবচেয়ে বেশি পাওয়া সরীসৃপ।":"Geckos are nocturnal insect-eaters, hunting around lights. In the Dhaka University survey H. frenatus was the most abundant reptile recorded."}</p></div>
 <div class="card"><h3>${lang==="bn"?"তক্ষকের ফাঁদ থেকে সাবধান":"Beware the tokay trap"}</h3><p>${lang==="bn"?"'ওষুধি' তক্ষকের অবৈধ ব্যবসা বিনিয়োগকারীদের ঠকায় (Daily Star, ২০১৩); WHO এমন ওষুধি গুণ অস্বীকার করেছে বলে প্রতিবেদনে বলা হয়েছে। বন্য গেকো কেনাবেচা শাস্তিযোগ্য।":"Illegal 'medicinal' tokay trade dupes investors (Daily Star, 2013); the report says WHO refuted such medicinal value. Trading wild geckos is punishable."}</p></div></div>
 <div class="card" style="margin-top:14px"><h3>${lang==="bn"?"আকার তুলনা (দেহ+লেজ, সেমি)":"Size comparison (body+tail, cm)"}</h3>
 ${SPECIES.slice().sort((a,b)=>b.cm-a.cm).map(s=>`<div class="bar-row"><span>${esc(spName(s))}</span><span class="bar"><i style="width:${s.cm/max*100}%"></i></span><span>${bnNum(s.cm,lang)} cm</span></div>`).join("")}
 <div class="row"><strong>${T[lang].convert}:</strong><input id="cmIn" type="number" min="0" step="0.1" value="13" style="width:110px"> cm = <span id="inOut"></span> in</div></div>`;
 const upd=()=>{const v=parseFloat($("cmIn").value);$("inOut").textContent=isNaN(v)||v<0?"—":bnNum(cmToIn(v).toFixed(2),lang);};
 $("cmIn").oninput=upd;upd();
}
function speciesView(){
 $("view-species").innerHTML=`<div class="row"><input id="q" placeholder="${T[lang].search}" style="flex:1;min-width:200px">
 <select id="placeF"><option value="all">${T[lang].all}</option><option value="wall">${T[lang].wall}</option><option value="tree">${T[lang].tree}</option></select>
 <label style="margin:0"><input type="checkbox" id="favF" style="width:auto"> ${T[lang].favOnly}</label></div><div id="spGrid" class="grid"></div>`;
 const draw=()=>{const list=searchSpecies($("q").value,$("placeF").value,favs,$("favF").checked);
  $("spGrid").innerHTML=list.length?list.map(s=>`<article class="card"><button class="fav ${favs.includes(s.id)?"on":""}" data-fav="${s.id}" aria-label="favourite">★</button>
   <h3>${esc(spName(s))}</h3><div class="sci">${esc(s.sci)}</div><span class="badge">${esc(s.local)}</span><span class="badge">${T[lang].size} ${bnNum(s.cm,lang)} cm</span><span class="badge">${s.place==="wall"?T[lang].wall:T[lang].tree}</span>
   <p>${esc(lang==="bn"?s.habitatBn:s.habitatEn)}</p><p class="muted">${esc(lang==="bn"?s.noteBn:s.noteEn)}</p></article>`).join("")
   :`<div class="card">${T[lang].empty}</div>`;
  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];save();draw();});};
 ["q","placeF","favF"].forEach(id=>$(id).addEventListener("input",draw));draw();
}
function identifyView(){
 $("view-identify").innerHTML=`<div class="card"><p>${T[lang].identify}</p>
 <label>${T[lang].place}</label><select id="iPlace"><option value="wall">${T[lang].wall}</option><option value="tree">${T[lang].tree}</option></select>
 <label>${T[lang].call}</label><select id="iCall"><option value="none">${T[lang].none}</option><option value="loud">${T[lang].loud}</option><option value="thik">${T[lang].thik}</option></select>
 <label>${T[lang].skin}</label><select id="iSkin"><option value="smooth">${T[lang].smooth}</option><option value="warty">${T[lang].warty}</option></select>
 <label>${T[lang].length}</label><input id="iCm" type="number" min="1" max="60" step="0.5" value="13">
 <div class="row"><button class="primary" id="iGo">${T[lang].go}</button></div><div id="iOut"></div></div>`;
 $("iGo").onclick=()=>{const cm=parseFloat($("iCm").value);
  if(!(cm>0&&cm<=60)){$("iOut").innerHTML=`<p class="err">${lang==="bn"?"দৈর্ঘ্য ১–৬০ সেমির মধ্যে দিন।":"Enter a length between 1 and 60 cm."}</p>`;return;}
  const r=identify({place:$("iPlace").value,call:$("iCall").value,skin:$("iSkin").value,cm}).slice(0,3);
  $("iOut").innerHTML=`<div class="result"><strong>${T[lang].best}:</strong><ol>${r.map(x=>{const s=SPECIES.find(y=>y.id===x.id);return `<li>${esc(spName(s))} <span class="sci">${esc(s.sci)}</span> — ${bnNum(x.score,lang)} (${x.why.join(", ")||"—"})</li>`;}).join("")}</ol><p class="muted">${T[lang].disclaimer}</p></div>`;};
}
function coexistView(){
 $("view-coexist").innerHTML=`<div class="card"><h3>${T[lang].check}</h3>
 ${CHECKS.map((c,i)=>`<label style="font-weight:400"><input type="checkbox" class="chk" style="width:auto"> ${esc(lang==="bn"?c.bn:c.en)}</label>`).join("")}
 <div id="chkOut" class="result"></div>
 <p>${lang==="bn"?"ঘরের টিকটিকি বিষাক্ত নয় এবং মানুষকে আক্রমণ করে না — তবু বন্য প্রাণী ধরবেন না; কামড় বা আঁচড় এড়াতে দূর থেকে দেখুন। তক্ষক জোরে ডাকলে সেটি তার স্বাভাবিক ডাক, বিপদের লক্ষণ নয়।":"House geckos are not venomous and do not attack people — still, never handle a wild animal; watch from a distance. A loud tokay call is normal behaviour, not a danger sign."}</p></div>`;
 const upd=()=>{const n=document.querySelectorAll(".chk:checked").length;
  $("chkOut").innerHTML=`${T[lang].score}: <strong>${bnNum(n,lang)}/${bnNum(CHECKS.length,lang)}</strong> — ${n===CHECKS.length?(lang==="bn"?"চমৎকার — গেকো-বান্ধব বাড়ি!":"Excellent — a gecko-friendly home!"):(lang==="bn"?"আরও কয়েকটি অভ্যাস যোগ করুন।":"A few more habits to add.")}`;};
 document.querySelectorAll(".chk").forEach(c=>c.onchange=upd);upd();
}
function sightingsView(){
 const opts=SPECIES.map(s=>`<option value="${s.id}">${esc(spName(s))}</option>`).join("")+`<option value="unknown">Hemidactylus sp. / ?</option>`;
 $("view-sightings").innerHTML=`<div class="card"><h3>${T[lang].sight}</h3>
 <label>${lang==="bn"?"প্রজাতি":"Species"}</label><select id="sSp">${opts}</select>
 <label>${lang==="bn"?"তারিখ":"Date"}</label><input id="sDate" type="date">
 <label>${lang==="bn"?"জায়গা (যেমন: রান্নাঘরের দেয়াল)":"Place (e.g. kitchen wall)"}</label><input id="sPlace" maxlength="80">
 <label>${lang==="bn"?"নোট (ঐচ্ছিক)":"Note (optional)"}</label><input id="sNote" maxlength="200">
 <div class="row"><button class="primary" id="sAdd">${T[lang].add}</button>
 <button id="sExport">Export JSON</button><button id="sImportBtn">Import JSON</button><input type="file" id="sFile" accept=".json" class="hidden">
 <button id="sErase">${lang==="bn"?"সব মুছুন":"Erase all"}</button></div><p id="sMsg" class="err"></p><div id="sList"></div></div>`;
 $("sDate").value=new Date().toISOString().slice(0,10);
 const draw=()=>{$("sList").innerHTML=sightings.length?`<table><tr><th>${lang==="bn"?"তারিখ":"Date"}</th><th>${lang==="bn"?"প্রজাতি":"Species"}</th><th>${lang==="bn"?"জায়গা":"Place"}</th><th></th></tr>
  ${sightings.map((s,i)=>{const sp=SPECIES.find(x=>x.id===s.species);return `<tr><td>${bnNum(s.date,lang)}</td><td>${sp?esc(spName(sp)):"Hemidactylus sp."}${s.note?`<div class="muted">${esc(s.note)}</div>`:""}</td><td>${esc(s.place)}</td><td><button data-del="${i}">✕</button></td></tr>`;}).join("")}</table>`
  :`<p class="muted">${lang==="bn"?"এখনো কোনো লগ নেই — আজ রাতে দেয়ালে তাকান!":"No sightings yet — look at the wall tonight!"}</p>`;
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{sightings.splice(+b.dataset.del,1);save();draw();});};
 $("sAdd").onclick=()=>{const s={species:$("sSp").value,date:$("sDate").value,place:$("sPlace").value.trim(),note:$("sNote").value.trim()};
  const e=validateSighting(s);if(e){$("sMsg").textContent=e;return;}$("sMsg").textContent="";sightings.unshift(s);save();draw();};
 $("sExport").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(sightings,null,2)],{type:"application/json"}));a.download="gecko-sightings.json";a.click();};
 $("sImportBtn").onclick=()=>$("sFile").click();
 $("sFile").onchange=async e=>{try{const data=JSON.parse(await e.target.files[0].text());
   if(!Array.isArray(data)||data.some(s=>validateSighting(s)))throw new Error("invalid file");
   sightings=data;save();draw();$("sMsg").textContent="";}catch(err){$("sMsg").textContent=String(err.message||err);}};
 $("sErase").onclick=()=>{if(prompt(lang==="bn"?"নিশ্চিত করতে DELETE লিখুন":"Type DELETE to confirm")==="DELETE"){sightings=[];save();draw();}};
 draw();
}
function quizView(){
 let order=[],answers=[];
 $("view-quiz").innerHTML=`<div class="card"><h3>${T[lang].quiz}</h3><p class="muted">${lang==="bn"?"সেরা স্কোর":"Best score"}: ${bnNum(best,lang)}/${bnNum(QUIZ.length,lang)}</p>
 <div class="row"><button class="primary" id="qStart">${T[lang].start}</button></div><div id="qBody"></div></div>`;
 $("qStart").onclick=()=>{order=QUIZ.map((_,i)=>i).sort(()=>Math.random()-0.5);answers=Array(QUIZ.length).fill(-1);
  $("qBody").innerHTML=order.map((qi,n)=>{const q=QUIZ[qi];const opts=q.opts.map((o,i)=>({o,i})).sort(()=>Math.random()-0.5);
   return `<div class="card" style="margin:10px 0"><strong>${bnNum(n+1,lang)}.</strong> ${esc(lang==="bn"?q.qBn:q.qEn)}
   ${opts.map(x=>`<label style="font-weight:400"><input type="radio" name="q${qi}" value="${x.i}" style="width:auto"> ${esc(x.o)}</label>`).join("")}</div>`;}).join("")
   +`<button class="primary" id="qDone">${lang==="bn"?"জমা দিন":"Submit"}</button><div id="qOut"></div>`;
  $("qDone").onclick=()=>{QUIZ.forEach((_,i)=>{const sel=document.querySelector(`input[name=q${i}]:checked`);answers[i]=sel?+sel.value:-1;});
   const sc=quizScore(answers);if(sc>best){best=sc;localStorage.setItem("gecko-best",best);}
   $("qOut").innerHTML=`<div class="result">${T[lang].score}: <strong>${bnNum(sc,lang)}/${bnNum(QUIZ.length,lang)}</strong></div>`;};};
}
function render(){renderTabs();views.forEach(v=>$("view-"+v).classList.toggle("hidden",v!==cur));
 ({overview,species:speciesView,identify:identifyView,coexist:coexistView,sightings:sightingsView,quiz:quizView})[cur]();}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";save();render();};
render();
}
