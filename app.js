(() => {
'use strict';
const $ = s => document.querySelector(s);
const KEY='insightHubV7Data';
const bnDate = d => new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dhaka',year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
const today = () => bnDate(new Date());
const clone = x => JSON.parse(JSON.stringify(x));
const defaults={prayers:{},tasbih:{},bookmarks:[],quranProgress:{},notes:[],settings:{city:'Sylhet',country:'Bangladesh',method:1,language:'bn',theme:'light'},goals:{},content:[]};
let data=loadData(), currentPage='home', selectedSurah=1, selectedDhikr='দরুদ শরিফ', qiblaBearing=null, compassHandler=null, prayerTimesToday=null, prayerTick=null, touchTasbihEnabled=true;
function loadData(){
 try{
  let raw=localStorage.getItem(KEY);
  if(!raw){raw=localStorage.getItem('insightHubV6Data');}
  const saved=raw?JSON.parse(raw):{};
  return {...clone(defaults),...saved,settings:{...defaults.settings,...(saved.settings||{})},prayers:saved.prayers||{},tasbih:saved.tasbih||{},goals:saved.goals||{},bookmarks:saved.bookmarks||[],notes:saved.notes||[]};
 }catch(e){return clone(defaults);}
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));}catch(e){toast('স্টোরেজ পূর্ণ। ব্যাকআপ নিয়ে কিছু ডেটা সরান।');}}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function toast(msg){const el=document.createElement('div');el.className='toast';el.textContent=msg;document.body.append(el);setTimeout(()=>el.remove(),2400);}
const modules=[['home','⌂','Dashboard'],['quran','۞','Al-Quran Pro'],['prayer','◷','Salah & Prayer'],['qibla','➤','Qibla Tracker'],['hadith','▤','Hadith Library'],['dua','☼','Dua & Adhkar'],['tasbih','◎','Digital Tasbih'],['tracker','✓','Amal Tracker'],['calendar','▦','Islamic Calendar'],['zakat','٪','Zakat Calculator'],['knowledge','✧','Knowledge Library'],['personal','▣','Personal Life'],['studio','✎','Insight Studio'],['settings','⚙','Settings']];
function renderNav(){$('#sideNav').innerHTML=modules.map(m=>`<button class="side-nav-item ${currentPage===m[0]?'active':''}" data-page="${m[0]}"><span>${m[1]}</span><span>${m[2]}</span></button>`).join('');}
function go(page){currentPage=page;$('#sidebar').classList.remove('open');renderNav();renderPage();document.querySelectorAll('#bottomNav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page||(page==='more'&&b.dataset.page==='more')));window.scrollTo(0,0);}
function head(t,s='Your daily companion for faith and growth'){return `<div class="page-head"><div><div class="eyebrow">INSIGHT HUB • PREMIUM</div><h1>${t}</h1><p>${s}</p></div></div>`;}
function hijriArabic(d=new Date()){try{return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Dhaka'}).format(d);}catch(e){return new Intl.DateTimeFormat('ar-SA-u-ca-islamic',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Dhaka'}).format(d);}}
function home(){
 const done=Object.values(data.prayers[today()]||{}).filter(Boolean).length, dhikr=Object.values(data.tasbih).reduce((a,b)=>a+(Number(b)||0),0);
 return `${head('আসসালামু আলাইকুম','আজকের দিনটি হোক ইবাদত, জ্ঞান ও কল্যাণে পরিপূর্ণ।')}<section class="hero"><div class="arabic">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div><h2>Welcome to Insight Hub</h2><p>একটি জায়গায় প্রয়োজনীয় ইসলামিক সহায়তা, ইবাদতের হিসাব এবং শেখার সরঞ্জাম।</p><div class="hero-meta"><span class="pill">${new Date().toLocaleDateString('bn-BD',{timeZone:'Asia/Dhaka',weekday:'long',day:'numeric',month:'long',year:'numeric'})}</span><span class="pill" dir="rtl">${esc(hijriArabic())}</span></div></section><section class="card" style="margin-top:15px"><div class="eyebrow">SALAH • ${esc(data.settings.city||'Sylhet')}</div><h2 id="homePrayerTitle">নামাজের সময়</h2><div id="homePrayerCountdown" class="muted">নামাজের সময় আনতে Prayer বিভাগে GPS ব্যবহার করুন।</div><button class="btn secondary" style="margin-top:10px" data-page="prayer">নামাজের সময় আপডেট</button></section><div class="grid" style="margin-top:16px">${[['◷',`${done}/5`,'আজকের নামাজ'],['۞',`${data.bookmarks.length}`,'Quran bookmarks'],['◎',dhikr.toLocaleString('bn-BD'),'মোট তাসবিহ']].map(x=>`<div class="card stat"><div class="stat-icon">${x[0]}</div><div><strong>${x[1]}</strong><small>${x[2]}</small></div></div>`).join('')}</div><h2 class="section-title">Explore your companion</h2><div class="grid">${modules.slice(1).map(m=>`<button class="module-card" data-page="${m[0]}"><span class="mi">${m[1]}</span><span><b>${m[2]}</b><small>Open section →</small></span></button>`).join('')}</div>`;
}
const surahs=[
[1,'আল-ফাতিহা','الفاتحة'],[2,'আল-বাকারা','البقرة'],[3,'আলে ইমরান','آل عمران'],[18,'আল-কাহফ','الكهف'],[36,'ইয়াসিন','يس'],[55,'আর-রহমান','الرحمن'],[56,'আল-ওয়াকিয়া','الواقعة'],[67,'আল-মুলক','الملك'],[78,'আন-নাবা','النبأ'],[85,'আল-বুরুজ','البروج'],[96,'আল-আলাক','العلق'],[97,'আল-কদর','القدر'],[112,'আল-ইখলাস','الإخلاص'],[113,'আল-ফালাক','الفلق'],[114,'আন-নাস','الناس']];
const DB_NAME='InsightHubQuranV71', STORE='surahs';
function openQuranDB(){return new Promise((resolve,reject)=>{if(!('indexedDB'in window))return reject(Error('IndexedDB unsupported'));const req=indexedDB.open(DB_NAME,1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE,{keyPath:'number'});};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function dbGet(n){const db=await openQuranDB();return new Promise((res,rej)=>{const r=db.transaction(STORE).objectStore(STORE).get(n);r.onsuccess=()=>res(r.result||null);r.onerror=()=>rej(r.error);});}
async function dbPut(v){const db=await openQuranDB();return new Promise((res,rej)=>{const r=db.transaction(STORE,'readwrite').objectStore(STORE).put(v);r.onsuccess=()=>res();r.onerror=()=>rej(r.error);});}
async function dbAll(){const db=await openQuranDB();return new Promise((res,rej)=>{const r=db.transaction(STORE).objectStore(STORE).getAll();r.onsuccess=()=>res(r.result||[]);r.onerror=()=>rej(r.error);});}
async function dbDelete(n){const db=await openQuranDB();return new Promise((res,rej)=>{const r=db.transaction(STORE,'readwrite').objectStore(STORE).delete(n);r.onsuccess=()=>res();r.onerror=()=>rej(r.error);});}
function quran(){return `${head('Al-Quran Pro','প্রথম ধাপে ১৫টি সূরা। পছন্দমতো ডাউনলোড করে অফলাইনে পড়ুন।')}<section class="card"><div class="field"><label>সূরা নির্বাচন</label><select id="surahSelect">${surahs.map(s=>`<option value="${s[0]}" ${s[0]===selectedSurah?'selected':''}>${s[0]}. ${s[1]} — ${s[2]}</option>`).join('')}</select></div><div class="btn-row"><button class="btn" id="loadSurah">সূরা খুলুন</button><button class="btn secondary" id="downloadSurah">অফলাইনে ডাউনলোড</button><button class="btn secondary" id="showBookmarks">বুকমার্ক (${data.bookmarks.length})</button></div><div id="offlineState" class="muted" style="margin-top:10px">ডাউনলোড অবস্থা যাচাই হচ্ছে…</div></section><div id="quranResult" class="card" style="margin-top:14px"><div class="empty">সূরা নির্বাচন করে “সূরা খুলুন” চাপুন।</div></div><div class="notice">ডাউনলোড করা সূরার আরবি পাঠ ও বাংলা অনুবাদ এই ডিভাইসে থাকবে। অন্য ডিভাইসে নিতে Backup সুবিধা ব্যবহার করুন।</div>`;}
async function fetchSurahData(n){
 const cached=await dbGet(n).catch(()=>null);if(cached)return cached;
 const [a,b]=await Promise.all([fetch(`https://api.alquran.cloud/v1/surah/${n}`),fetch(`https://api.alquran.cloud/v1/surah/${n}/bn.bengali`)]);
 if(!a.ok||!b.ok)throw Error('Network error');const ar=await a.json(),bn=await b.json();
 if(ar.code!==200||bn.code!==200||!ar.data?.ayahs?.length)throw Error('Invalid Quran response');
 return {number:n,name:ar.data.name,englishName:ar.data.englishName,translation:ar.data.englishNameTranslation,ayahs:ar.data.ayahs.map((x,i)=>({number:x.numberInSurah,ar:x.text,bn:bn.data.ayahs?.[i]?.text||''})),savedAt:Date.now()};
}
async function renderSurah(n){
 const box=$('#quranResult');box.innerHTML='<div class="empty">সূরা লোড হচ্ছে…</div>';
 try{const v=await fetchSurahData(n);box.innerHTML=`<h2 dir="rtl">${esc(v.name)} — ${esc(v.englishName)}</h2><p class="muted">${esc(v.translation)} • ${v.ayahs.length} আয়াত ${v.savedAt?'':' '}</p>`+v.ayahs.map(a=>`<article class="ayah"><div class="arabic-text">${esc(a.ar)} ۞ <small>${a.number}</small></div><p>${esc(a.bn||'বাংলা অনুবাদ পাওয়া যায়নি')}</p><button class="btn secondary" data-bookmark="${a.number}">☆ Bookmark</button></article>`).join('');
 box.querySelectorAll('[data-bookmark]').forEach(b=>b.onclick=()=>{const ay=Number(b.dataset.bookmark);if(!data.bookmarks.some(x=>x.surah===n&&x.ayah===ay))data.bookmarks.push({surah:n,ayah:ay});save();b.textContent='★ Saved';});
 }catch(e){box.innerHTML='<div class="empty">সূরা লোড করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।</div>';}}
async function updateOfflineState(){const el=$('#offlineState');if(!el)return;try{const all=await dbAll();el.textContent=`এই ডিভাইসে ${all.length}টি সূরা অফলাইনে সংরক্ষিত`; }catch(e){el.textContent='এই ব্রাউজারে অফলাইন ডেটা সংরক্ষণ সমর্থিত নয়।';}}
async function downloadSelectedSurah(){const n=selectedSurah;const b=$('#downloadSurah');b.disabled=true;b.textContent='ডাউনলোড হচ্ছে…';try{const v=await fetchSurahData(n);await dbPut(v);toast('সূরা অফলাইনে সংরক্ষিত হয়েছে');}catch(e){toast('ডাউনলোড হয়নি। ইন্টারনেট সংযোগ পরীক্ষা করুন।');}finally{b.disabled=false;b.textContent='অফলাইনে ডাউনলোড';updateOfflineState();}}
const duaItems=[{title:'ঘুম থেকে জাগার দোয়া',ar:'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',meaning:'সমস্ত প্রশংসা আল্লাহর, যিনি আমাদের ঘুমের পর জীবিত করেছেন; আর তাঁর কাছেই পুনরুত্থান।',ref:'সহিহ বুখারি ৬৩১২'},{title:'খাবার শুরুর দোয়া',ar:'بِسْمِ اللَّهِ',meaning:'আল্লাহর নামে।',ref:'সুনান আবু দাউদ ৩৭৬৭'},{title:'ইস্তিগফার',ar:'أَسْتَغْفِرُ اللَّهَ',meaning:'আমি আল্লাহর কাছে ক্ষমা প্রার্থনা করছি।',ref:'সাধারণ ইস্তিগফারের বাক্য'},{title:'মসজিদে প্রবেশের দোয়া',ar:'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',meaning:'হে আল্লাহ, আমার জন্য আপনার রহমতের দরজাগুলো খুলে দিন।',ref:'সহিহ মুসলিম ৭১৩'}];
function dua(){return `${head('Dua & Adhkar','প্রতিদিনের প্রয়োজনীয় দোয়া ও যিকির।')}<div class="list">${duaItems.map(d=>`<article class="card"><b>${d.title}</b><div class="arabic-text">${d.ar}</div><p>${d.meaning}</p><small class="muted">সূত্র: ${d.ref}</small></article>`).join('')}</div>`;}
function tasbih(){const names=['দরুদ শরিফ','ইস্তিগফার','سُبْحَانَ اللَّهِ','الْحَمْدُ لِلَّهِ','اللَّهُ أَكْبَرُ','لَا إِلَٰهَ إِلَّا اللَّهُ'],n=Number(data.tasbih[selectedDhikr]||0);return `${head('Digital Tasbih','একাধিক যিকিরের আলাদা কাউন্টার।')}<section class="card"><div class="field"><label>যিকির নির্বাচন</label><select id="dhikrSelect">${names.map(x=>`<option ${x===selectedDhikr?'selected':''}>${x}</option>`).join('')}</select></div><div class="tasbih-count" id="count">${n.toLocaleString('bn-BD')}</div><button class="circle-btn" id="countBtn">+1</button><label class="list-row" style="margin-top:10px"><span>স্ক্রিনের ফাঁকা জায়গায় ট্যাপ করেও গণনা</span><input type="checkbox" id="touchTasbih" ${touchTasbihEnabled?'checked':''}></label><small class="muted">শুধু এই Tasbih পেজ খোলা ও চালু থাকলে কাজ করবে।</small><div class="btn-row" style="justify-content:center"><button class="btn secondary" id="minusBtn">− 1</button><button class="btn danger" id="resetBtn">Reset</button></div></section>`;}
const tasks=['Fajr','Dhuhr','Asr','Maghrib','Isha','Quran','Tahajjud','Dhikr','Istighfar','Salawat'];
function tracker(){
 const date=trackerDate||today(),record=data.goals[date]||{},prayerRecord=data.prayers[date]||{},done=tasks.filter(t=>['Fajr','Dhuhr','Asr','Maghrib','Isha'].includes(t)?prayerRecord[t]:record[t]).length;
 const selected=trackerMonth||date.slice(0,7);
 return `${head('Worship & Amal Tracker','দৈনিক হিসাব সংরক্ষণ, পুরোনো দিনের ইতিহাস এবং সাপ্তাহিক/মাসিক রিপোর্ট।')}<section class="card"><div class="field"><label>তারিখ নির্বাচন</label><input type="date" id="trackerDate" value="${date}" max="${today()}"></div><div class="list">${tasks.map(t=>{const checked=['Fajr','Dhuhr','Asr','Maghrib','Isha'].includes(t)?prayerRecord[t]:record[t];return `<label class="list-row prayer-check"><span>${t}</span><input type="checkbox" data-goal="${t}" ${checked?'checked':''}></label>`;}).join('')}</div><div class="progress" style="margin-top:16px"><i id="goalProgress" style="width:${done/tasks.length*100}%"></i></div><p class="muted" id="goalText">${done}/${tasks.length} completed</p><p class="muted">প্রতিটি পরিবর্তন স্বয়ংক্রিয়ভাবে নির্বাচিত তারিখে সংরক্ষিত হয়।</p></section><section class="card" style="margin-top:14px"><div class="field"><label>মাসিক রিপোর্ট</label><input type="month" id="trackerMonth" value="${selected}"></div><div id="monthReport"></div></section><div class="notice">এটি ব্যক্তিগত স্মরণ ও ট্র্যাকিংয়ের ব্যবস্থা; কোনো ইবাদতের গ্রহণযোগ্যতার মাপকাঠি নয়।</div>`;
}
let trackerMonth=today().slice(0,7), trackerDate=today();
function reportCounts(date){const g=data.goals[date]||{},p=data.prayers[date]||{};const salah=tasks.slice(0,5).filter(t=>!!p[t]||!!g[t]).length;const amal=tasks.slice(5).filter(t=>!!g[t]).length;return {salah,amal,total:salah+amal};}
function renderMonthReport(){
 const el=$('#monthReport');if(!el)return;const month=$('#trackerMonth').value||trackerMonth;trackerMonth=month;
 const keys=[...new Set([...Object.keys(data.goals),...Object.keys(data.prayers)])].filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&d.startsWith(month)).sort();
 let html=`<p><b>${keys.length}</b> দিনের রেকর্ড সংরক্ষিত</p><div class="table-wrap"><table class="table"><thead><tr><th>তারিখ</th><th>নামাজ /৫</th><th>অন্যান্য আমল /৫</th><th>মোট /১০</th></tr></thead><tbody>`;
 for(const d of keys){const c=reportCounts(d);html+=`<tr><td>${d}</td><td>${c.salah}/5</td><td>${c.amal}/5</td><td>${c.total}/10</td></tr>`;}
 html+='</tbody></table></div>';if(!keys.length)html+='<div class="empty">এই মাসে এখনো কোনো রেকর্ড নেই।</div>';
 const chosen=trackerDate||today(),base=new Date(chosen+'T12:00:00');const weekStart=new Date(base);weekStart.setDate(base.getDate()-((base.getDay()+6)%7));
 const weekKeys=Array.from({length:7},(_,i)=>{const d=new Date(weekStart);d.setDate(weekStart.getDate()+i);return bnDate(d)});const weekRows=weekKeys.filter(d=>data.goals[d]||data.prayers[d]);
 const sum=weekRows.reduce((a,d)=>{const c=reportCounts(d);a.salah+=c.salah;a.amal+=c.amal;a.total+=c.total;return a;},{salah:0,amal:0,total:0});
 html+=`<div class="notice"><b>নির্বাচিত তারিখের সপ্তাহ (সোমবার–রবিবার)</b><br>${weekKeys[0]} – ${weekKeys[6]}<br>${weekRows.length} দিনের রেকর্ড • নামাজ ${sum.salah}/${weekRows.length*5} • অন্যান্য আমল ${sum.amal}/${weekRows.length*5} • মোট ${sum.total}/${weekRows.length*10}</div>`;el.innerHTML=html;
}
function prayer(){return `${head('Salah & Prayer Center','আপনার শহরের নামাজের সময় ও দৈনিক নামাজ ট্র্যাকার।')}<section class="card"><div class="grid two"><div class="field"><label>শহর</label><input id="city" value="${esc(data.settings.city)}"></div><div class="field"><label>দেশ</label><input id="country" value="${esc(data.settings.country)}"></div></div><div class="field"><label>Calculation method</label><select id="method">${[['1','University of Islamic Sciences, Karachi'],['2','Islamic Society of North America'],['3','Muslim World League'],['4','Umm Al-Qura, Makkah']].map(x=>`<option value="${x[0]}" ${String(data.settings.method)===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></div><div class="btn-row"><button class="btn" id="getTimes">শহর দিয়ে সময় দেখুন</button><button class="btn secondary" id="gpsTimes">GPS দিয়ে সময় নির্ধারণ</button></div><div id="times" class="list" style="margin-top:12px"></div></section><h2 class="section-title">আজকের নামাজ ট্র্যাকার</h2><section class="card"><div class="list">${['Fajr','Dhuhr','Asr','Maghrib','Isha'].map(p=>`<label class="list-row prayer-check"><span>${p}</span><input type="checkbox" data-prayer="${p}" ${((data.prayers[today()]||{})[p]||(data.goals[today()]||{})[p])?'checked':''}></label>`).join('')}</div></section>`;}
function qibla(){return `${head('Qibla Tracker','একবার চাপ দিন—লোকেশন ও কম্পাস স্বয়ংক্রিয়ভাবে চালু হবে।')}<section class="card"><p>ফোনটি সমতলভাবে রাখুন এবং লোকেশন/মোশন অনুমতি চাইলে Allow দিন।</p><button class="btn" id="startQibla">অটো কিবলা নির্ধারণ করুন</button><div class="qibla-wrap"><div class="compass" id="compass"><div class="compass-n">N</div><div class="compass-needle" id="compassNeedle"></div><div class="compass-center">🕋</div></div><div id="qiblaResult" class="empty">বোতামে চাপ দিলে আপনার অবস্থান অনুযায়ী কিবলার দিক নির্ণয় হবে।</div></div></section><div class="notice">সঠিকভাবে ফোনের দিকে নির্দেশ করতে ডিভাইসে কম্পাস সেন্সর ও ব্রাউজারের অনুমতি প্রয়োজন। সেন্সর না থাকলে শুধু GPS-ভিত্তিক কিবলার বিয়ারিং দেখাবে।</div>`;}
function calendar(){const now=new Date(),h=hijriArabic(now);return `${head('Islamic Calendar','বাংলাদেশের স্থানীয় তারিখ অনুযায়ী হিজরি তারিখ।')}<section class="card"><div class="eyebrow">TODAY • HIJRI DATE</div><h2 style="font-size:27px" dir="rtl">${esc(h)}</h2><p class="muted">Gregorian: ${now.toLocaleDateString('bn-BD',{timeZone:'Asia/Dhaka',dateStyle:'full'})}</p></section><div class="notice">হিজরি তারিখ Umm al-Qura ক্যালেন্ডার অনুযায়ী দেখানো হয়। বাংলাদেশের স্থানীয় চাঁদ দেখার ঘোষণায় এক দিনের পার্থক্য হতে পারে।</div>`;}
function zakat(){return `${head('Zakat Calculator','প্রাথমিক হিসাবের সহায়ক। জটিল সম্পদের ক্ষেত্রে আলেমের পরামর্শ নিন।')}<section class="card"><div class="field"><label>যোগ্য সম্পদ (BDT)</label><input type="number" id="assets" min="0" value="0"></div><div class="field"><label>তাৎক্ষণিক পরিশোধযোগ্য দায় (BDT)</label><input type="number" id="debts" min="0" value="0"></div><div class="field"><label>নিসাব সীমা (BDT)</label><input type="number" id="nisab" min="0" value="0"></div><button class="btn" id="calcZakat">হিসাব করুন</button><div id="zakatResult" class="notice">হিসাবের ফল এখানে দেখা যাবে।</div></section>`;}
function notesPage(kind){const title=kind==='studio'?'Insight Studio':'Personal Life',list=data.notes.filter(n=>n.kind===kind);return `${head(title,'ব্যক্তিগত লেখা ও কনটেন্ট সংরক্ষণ।')}<section class="card"><div class="field"><label>শিরোনাম</label><input id="noteTitle" placeholder="শিরোনাম লিখুন"></div><div class="field"><label>বিস্তারিত</label><textarea id="noteBody" placeholder="এখানে লিখুন..."></textarea></div><button class="btn" id="saveNote">সংরক্ষণ</button></section><h2 class="section-title">সংরক্ষিত লেখা</h2><div class="list">${list.map(n=>`<article class="card"><b>${esc(n.title)}</b><p>${esc(n.body)}</p><button class="btn danger" data-delete-note="${n.id}">মুছুন</button></article>`).join('')||'<div class="empty">এখনো কিছু সংরক্ষণ করা হয়নি।</div>'}</div>`;}
function hadith(){return `${head('Hadith Library','হাদিসের নির্ভরযোগ্য জ্ঞান ও রেফারেন্স।')}<div class="grid two">${['সহিহ বুখারি','সহিহ মুসলিম','সুনান আবু দাউদ','জামে তিরমিজি','সুনান নাসাঈ','সুনান ইবনে মাজাহ'].map(x=>`<div class="card"><b>${x}</b><p class="muted">সংগ্রহের বিভাগ</p><span class="tag">ডেটাসেট প্রয়োজন</span></div>`).join('')}</div><div class="notice">পূর্ণ হাদিসের মূল ডেটাবেস এই সংস্করণে নেই।</div>`;}
function knowledge(){return `${head('Islamic Knowledge Library','বিষয়ভিত্তিক ইসলামি জ্ঞান শেখার বিভাগ।')}<div class="grid two">${[['আকিদা','বিশ্বাসের মৌলিক বিষয়'],['ফিকহ','ইবাদত ও দৈনন্দিন বিধান'],['সিরাত','রাসুল ﷺ-এর জীবন'],['সাহাবিদের জীবনী','সাহাবায়ে কেরামের জীবন'],['ইসলামের ইতিহাস','ইতিহাস ও সভ্যতা'],['ইসলামিক বই','পাঠ তালিকা ও নোট']].map(x=>`<div class="card"><b>${x[0]}</b><p class="muted">${x[1]}</p></div>`).join('')}</div>`;}
function settings(){return `${head('Settings','থিম, ব্যাকআপ ও ব্যক্তিগত সেটিংস।')}<section class="card"><div class="field"><label>ভাষা</label><select id="language"><option value="bn">বাংলা</option><option value="ar">العربية</option><option value="en">English</option></select></div><div class="field"><label>Theme</label><select id="themeSelect"><option value="light">Light</option><option value="dark">Dark</option></select></div><div class="btn-row"><button class="btn" id="backupBtn">Backup JSON</button><label class="btn secondary" for="restoreFile">Restore JSON</label><input id="restoreFile" type="file" accept="application/json" hidden></div></section><div class="notice">অ্যাপের তথ্য এই ডিভাইসে থাকে। কুরআনের অফলাইন ডাউনলোড IndexedDB-তে আলাদাভাবে থাকে; JSON ব্যাকআপে অন্তর্ভুক্ত নয়।</div><button class="btn danger" id="clearData">সব স্থানীয় ডেটা মুছুন</button>`;}
function more(){return `${head('Explore','Insight Hub-এর সব বিভাগ।')}<div class="grid">${modules.slice(1).map(m=>`<button class="module-card" data-page="${m[0]}"><span class="mi">${m[1]}</span><span><b>${m[2]}</b><small>Open section →</small></span></button>`).join('')}</div>`;}
function renderPage(){let html='';switch(currentPage){case'home':html=home();break;case'quran':html=quran();break;case'prayer':html=prayer();break;case'qibla':html=qibla();break;case'hadith':html=hadith();break;case'dua':html=dua();break;case'tasbih':html=tasbih();break;case'tracker':html=tracker();break;case'calendar':html=calendar();break;case'zakat':html=zakat();break;case'knowledge':html=knowledge();break;case'personal':html=notesPage('personal');break;case'studio':html=notesPage('studio');break;case'settings':html=settings();break;case'more':html=more();break;default:html=home();}$('#main').innerHTML=html;bindPage();}
function incrementTasbih(){data.tasbih[selectedDhikr]=(Number(data.tasbih[selectedDhikr])||0)+1;save();const c=$('#count');if(c)c.textContent=data.tasbih[selectedDhikr].toLocaleString('bn-BD');}
function bindPage(){
 if(currentPage==='quran'){$('#loadSurah').onclick=()=>{selectedSurah=Number($('#surahSelect').value);renderSurah(selectedSurah);};$('#surahSelect').onchange=e=>selectedSurah=Number(e.target.value);$('#downloadSurah').onclick=downloadSelectedSurah;$('#showBookmarks').onclick=()=>{$('#quranResult').innerHTML=data.bookmarks.map(b=>`<div class="list-row"><span>Surah ${b.surah}, Ayah ${b.ayah}</span><button class="btn secondary" data-open="${b.surah}">Open</button></div>`).join('')||'<div class="empty">কোনো বুকমার্ক নেই।</div>';document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>renderSurah(Number(b.dataset.open)));};updateOfflineState();}
 if(currentPage==='tasbih'){$('#dhikrSelect').onchange=e=>{selectedDhikr=e.target.value;renderPage();};$('#touchTasbih').onchange=e=>touchTasbihEnabled=e.target.checked;$('#main').onclick=e=>{if(currentPage!=='tasbih'||!touchTasbihEnabled)return;if(e.target.closest('button,input,select,label,a'))return;incrementTasbih();};$('#countBtn').onclick=incrementTasbih;$('#minusBtn').onclick=()=>{data.tasbih[selectedDhikr]=Math.max(0,(Number(data.tasbih[selectedDhikr])||0)-1);save();$('#count').textContent=data.tasbih[selectedDhikr].toLocaleString('bn-BD');};$('#resetBtn').onclick=()=>{if(confirm('এই যিকিরের কাউন্টার শূন্য করবেন?')){data.tasbih[selectedDhikr]=0;save();$('#count').textContent='০';}};}
 if(currentPage==='prayer'){$('#getTimes').onclick=getPrayerTimes;$('#gpsTimes').onclick=getGpsPrayerTimes;if(data.prayerTimes?.date===today())renderPrayerTimes(data.prayerTimes.timings);document.querySelectorAll('[data-prayer]').forEach(c=>c.onchange=()=>{data.prayers[today()]??={};data.prayers[today()][c.dataset.prayer]=c.checked;data.goals[today()]??={};data.goals[today()][c.dataset.prayer]=c.checked;save();});}
 if(currentPage==='tracker'){
  $('#trackerDate').onchange=e=>{trackerDate=e.target.value||today();renderPage();};
  document.querySelectorAll('[data-goal]').forEach(c=>c.onchange=()=>{const key=c.dataset.goal;if(['Fajr','Dhuhr','Asr','Maghrib','Isha'].includes(key)){data.prayers[trackerDate]??={};data.prayers[trackerDate][key]=c.checked;}else{data.goals[trackerDate]??={};data.goals[trackerDate][key]=c.checked;}save();updateTrackerProgress();renderMonthReport();});
  $('#trackerMonth').onchange=renderMonthReport;renderMonthReport();
 }
 if(currentPage==='qibla'){$('#startQibla').onclick=startQibla;}
 if(currentPage==='calendar'){}
 if(currentPage==='zakat')$('#calcZakat').onclick=()=>{const a=Number($('#assets').value)||0,d=Number($('#debts').value)||0,n=Number($('#nisab').value)||0,net=Math.max(0,a-d);$('#zakatResult').textContent=net<n?'আপনার দেওয়া নিসাবের নিচে।':`প্রাথমিক ২.৫% হিসাব: ৳${(net*.025).toLocaleString('en-BD',{maximumFractionDigits:2})}`;};
 if(['personal','studio'].includes(currentPage)){$('#saveNote').onclick=()=>{const title=$('#noteTitle').value.trim(),body=$('#noteBody').value.trim();if(!title&&!body)return toast('লেখা যোগ করুন');data.notes.unshift({id:Date.now(),kind:currentPage,title,body});save();renderPage();toast('সংরক্ষণ হয়েছে');};document.querySelectorAll('[data-delete-note]').forEach(b=>b.onclick=()=>{data.notes=data.notes.filter(n=>String(n.id)!==b.dataset.deleteNote);save();renderPage();});}
 if(currentPage==='settings'){$('#language').value=data.settings.language||'bn';$('#themeSelect').value=data.settings.theme||'light';$('#language').onchange=e=>{data.settings.language=e.target.value;save();toast('ভাষার পছন্দ সংরক্ষিত।');};$('#themeSelect').onchange=e=>setTheme(e.target.value);$('#backupBtn').onclick=backup;$('#restoreFile').onchange=restore;$('#clearData').onclick=()=>{if(confirm('সব স্থানীয় Insight Hub ডেটা মুছে ফেলবেন?')){localStorage.removeItem(KEY);data=clone(defaults);save();renderPage();toast('স্থানীয় ডেটা মুছে ফেলা হয়েছে');}};}
}
function renderTrackerDate(){renderPage();}
function updateTrackerProgress(){const all=[...document.querySelectorAll('[data-goal]')],n=all.filter(x=>x.checked).length,bar=$('#goalProgress'),txt=$('#goalText');if(bar)bar.style.width=(n/(all.length||1)*100)+'%';if(txt)txt.textContent=`${n}/${all.length} completed`;}
const prayerKeys=['Fajr','Dhuhr','Asr','Maghrib','Isha'];
function parseTime(t){const m=String(t||'').match(/(\d{1,2}):(\d{2})/);if(!m)return null;const d=new Date();d.setHours(Number(m[1]),Number(m[2]),0,0);return d;}
function savePrayerTimes(timings,source){prayerTimesToday=timings;data.prayerTimes={date:today(),timings,source};save();renderPrayerTimes(timings);updateHomeCountdown();}
function renderPrayerTimes(t){const el=$('#times');if(el)el.innerHTML=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'].map(k=>`<div class="list-row"><b>${k}</b><strong>${esc(t[k]||'—')}</strong></div>`).join('');}
async function getPrayerTimes(){const city=$('#city').value.trim(),country=$('#country').value.trim(),method=$('#method').value;if(!city||!country)return toast('শহর ও দেশ লিখুন');data.settings={...data.settings,city,country,method:Number(method)};save();$('#times').innerHTML='<div class="empty">লোড হচ্ছে…</div>';try{const d=new Date(),url=`https://api.aladhan.com/v1/timingsByCity/${d.getDate()}-${d.getMonth()+1}-${d.getFullYear()}?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=${method}`,r=await fetch(url),j=await r.json();if(j.code!==200)throw Error();savePrayerTimes(j.data.timings,'city');}catch(e){$('#times').innerHTML='<div class="notice">সময় পাওয়া যায়নি। শহর, দেশ ও ইন্টারনেট সংযোগ পরীক্ষা করুন।</div>';}}
async function getGpsPrayerTimes(){if(!navigator.geolocation)return toast('এই ব্রাউজারে GPS নেই');const el=$('#times');el.innerHTML='<div class="empty">GPS অবস্থান নেওয়া হচ্ছে…</div>';navigator.geolocation.getCurrentPosition(async pos=>{try{const lat=pos.coords.latitude,lon=pos.coords.longitude,method=$('#method').value,d=new Date(),url=`https://api.aladhan.com/v1/timings/${d.getDate()}-${d.getMonth()+1}-${d.getFullYear()}?latitude=${lat}&longitude=${lon}&method=${method}`,r=await fetch(url),j=await r.json();if(j.code!==200)throw Error();data.settings.lastLocation={lat,lon};savePrayerTimes(j.data.timings,'gps');toast('GPS অনুযায়ী নামাজের সময় আপডেট হয়েছে');}catch(e){el.innerHTML='<div class="notice">GPS সময় পাওয়া যায়নি। ইন্টারনেট দিয়ে আবার চেষ্টা করুন।</div>';}},e=>{el.innerHTML='<div class="notice">লোকেশন অনুমতি দিন এবং GPS চালু রাখুন।</div>';},{enableHighAccuracy:true,timeout:20000,maximumAge:300000});}
function updateHomeCountdown(){
 const title=$('#homePrayerTitle'),box=$('#homePrayerCountdown');if(!title||!box)return;
 const saved=data.prayerTimes;if(!saved||saved.date!==today()){title.textContent='নামাজের সময়';box.textContent='আজকের সময় আনতে Prayer বিভাগে GPS ব্যবহার করুন।';return;}
 const now=new Date(),entries=prayerKeys.map(k=>({name:k,time:parseTime(saved.timings[k])})).filter(x=>x.time);
 let next=entries.find(x=>x.time>now);const prev=[...entries].reverse().find(x=>x.time<=now);
 if(!next){const fajr=entries.find(x=>x.name==='Fajr');if(fajr){const tomorrow=new Date(fajr.time);tomorrow.setDate(tomorrow.getDate()+1);next={name:'Fajr',time:tomorrow};}}
 if(!next){title.textContent='নামাজের সময়';box.textContent='পরবর্তী নামাজের সময় নির্ণয় করা যায়নি। Prayer বিভাগে সময় আবার আপডেট করুন।';return;}
 title.textContent=prev?`বর্তমান সময়: ${prev.name} • পরবর্তী: ${next.name}`:`পরবর্তী নামাজ: ${next.name}`;
 const ms=Math.max(0,next.time-now),h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000),sec=Math.floor(ms%60000/1000);
 box.textContent=`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')} বাকি • ${saved.source==='gps'?'GPS':'শহর'} ভিত্তিক সময়${next.name==='Fajr'&&next.time>entries[entries.length-1].time?' • আগামী ফজরের আনুমানিক সময়':''}`;
}

function bearingTo(lat,lon){const kLat=21.4225,kLon=39.8262,rad=x=>x*Math.PI/180,y=Math.sin(rad(kLon-lon)),x=Math.cos(rad(lat))*Math.tan(rad(kLat))-Math.sin(rad(lat))*Math.cos(rad(kLon-lon));return (Math.atan2(y,x)*180/Math.PI+360)%360;}
async function startQibla(){
 const out=$('#qiblaResult'),btn=$('#startQibla');
 if(!navigator.geolocation){out.textContent='এই ব্রাউজারে লোকেশন সাপোর্ট নেই।';return;}
 btn.disabled=true;btn.textContent='কিবলার দিক নির্ণয় হচ্ছে…';
 out.textContent='লোকেশন ও কম্পাস অনুমতি নেওয়া হচ্ছে…';
 qiblaBearing=null;
 if(compassHandler){
  window.removeEventListener('deviceorientationabsolute',compassHandler,true);
  window.removeEventListener('deviceorientation',compassHandler,true);
  compassHandler=null;
 }
 let sensorSeen=false;
 let permissionPromise=Promise.resolve('granted');
 try{
  if(typeof DeviceOrientationEvent!=='undefined' &&
     typeof DeviceOrientationEvent.requestPermission==='function'){
   permissionPromise=DeviceOrientationEvent.requestPermission();
  }
 }catch(e){permissionPromise=Promise.reject(e);}
 try{
  const permission=await permissionPromise;
  if(permission!=='granted')throw Error('motion-permission');
  if(typeof DeviceOrientationEvent!=='undefined'){
   compassHandler=e=>{
    let heading=null;
    if(typeof e.webkitCompassHeading==='number'){
     heading=e.webkitCompassHeading;
    }else if(typeof e.alpha==='number' && e.absolute===true){
     heading=(360-e.alpha)%360;
    }
    if(heading!==null && Number.isFinite(heading)){
     sensorSeen=true;
     const needle=$('#compassNeedle');if(needle)needle.style.opacity='1';
     updateNeedle(heading);
    }
   };
   window.addEventListener('deviceorientationabsolute',compassHandler,true);
   window.addEventListener('deviceorientation',compassHandler,true);
  }
 }catch(e){
  out.innerHTML='কম্পাসের অনুমতি পাওয়া যায়নি। GPS বিয়ারিং দেখানো হবে; ফোন ঘোরালে নির্দেশক নাও ঘুরতে পারে।';
 }
 navigator.geolocation.getCurrentPosition(pos=>{
  qiblaBearing=bearingTo(pos.coords.latitude,pos.coords.longitude);
  const bearingText=`<h2 style="font-size:34px;color:var(--green)">${qiblaBearing.toFixed(1)}°</h2><p>উত্তর দিক থেকে কিবলার দিক (clockwise)</p><h3 id="bearingCompassName">${directionName(qiblaBearing)}</h3><small class="muted">GPS accuracy: ±${Math.round(pos.coords.accuracy)} m</small><p id="relativeDirection">কম্পাস সেন্সরের সংকেতের অপেক্ষায়…</p>`;
  out.innerHTML=bearingText;
  const needle=$('#compassNeedle');if(needle)needle.style.opacity='0.25';
  setTimeout(()=>{
   if(qiblaBearing!==null && !sensorSeen){
    const msg=$('#relativeDirection');
    if(msg)msg.textContent='এই ডিভাইস/ব্রাউজার থেকে কম্পাসের তথ্য পাওয়া যায়নি। উপরের ডিগ্রি GPS-ভিত্তিক কিবলার দিক; ফোন ঘোরানোর সঙ্গে নির্দেশক নাও ঘুরতে পারে।';
   }
  },4500);
  btn.disabled=false;btn.textContent='আবার কিবলা নির্ণয় করুন';
 },err=>{
  out.textContent=err.code===1?'লোকেশন অনুমতি দেওয়া হয়নি। Browser settings থেকে Location Allow করে আবার চেষ্টা করুন।':'লোকেশন পাওয়া যায়নি। ফোনের Location/GPS চালু করে আবার চেষ্টা করুন।';
  btn.disabled=false;btn.textContent='আবার চেষ্টা করুন';
 },{enableHighAccuracy:true,timeout:20000,maximumAge:0});
}
function directionName(deg){const names=['উত্তর','উত্তর-উত্তর-পূর্ব','উত্তর-পূর্ব','পূর্ব-উত্তর-পূর্ব','পূর্ব','পূর্ব-দক্ষিণ-পূর্ব','দক্ষিণ-পূর্ব','দক্ষিণ-দক্ষিণ-পূর্ব','দক্ষিণ','দক্ষিণ-দক্ষিণ-পশ্চিম','দক্ষিণ-পশ্চিম','পশ্চিম-দক্ষিণ-পশ্চিম','পশ্চিম','পশ্চিম-উত্তর-পশ্চিম','উত্তর-পশ্চিম','উত্তর-উত্তর-পশ্চিম'];return names[Math.round(((deg%360)+360)%360/22.5)%16];}
function updateNeedle(heading){
 if(qiblaBearing===null)return;
 const rel=(qiblaBearing-heading+360)%360;
 const needle=$('#compassNeedle');
 if(needle){needle.style.transform=`rotate(${rel}deg)`;needle.style.opacity='1';}
 const txt=$('#relativeDirection');
 if(txt)txt.textContent=`ফোনের সামনের দিক থেকে কিবলা: ${directionName(rel)} • ${rel.toFixed(0)}°`;
 const label=$('#bearingCompassName');if(label)label.textContent=`কিবলার দিক: ${directionName(qiblaBearing)}`;
}
function setTheme(theme){data.settings.theme=theme;save();document.documentElement.dataset.theme=theme;$('#themeBtn').textContent=theme==='dark'?'☀':'☾';const s=$('#themeSelect');if(s)s.value=theme;}
function backup(){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='insight-hub-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
function restore(e){const f=e.target.files[0];if(!f)return;const reader=new FileReader();reader.onload=()=>{try{const p=JSON.parse(reader.result);if(!p||typeof p!=='object')throw Error();data={...clone(defaults),...p,settings:{...defaults.settings,...(p.settings||{})}};save();renderPage();toast('Backup restore হয়েছে');}catch(err){toast('সঠিক backup JSON নয়');}};reader.readAsText(f);}
$('#themeBtn').onclick=()=>setTheme(data.settings.theme==='dark'?'light':'dark');
$('#menuBtn').onclick=()=>$('#sidebar').classList.toggle('open');
document.addEventListener('click',e=>{const b=e.target.closest('[data-page]');if(b){e.preventDefault();go(b.dataset.page);}});
setTheme(data.settings.theme||'light');renderNav();go('home');if(data.prayerTimes?.date===today())prayerTimesToday=data.prayerTimes.timings;updateHomeCountdown();prayerTick=setInterval(updateHomeCountdown,1000);
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(e=>console.warn('SW registration failed',e)));
})();