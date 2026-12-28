(() => {
'use strict';
const $ = s => document.querySelector(s);
const KEY = 'insightHubV7Data';
const today = () => new Date().toISOString().slice(0,10);
const defaults = {
  prayers:{}, tasbih:{}, bookmarks:[], quranProgress:{}, notes:[],
  settings:{city:'Sylhet',country:'Bangladesh',method:1,language:'bn',theme:'light'},
  goals:{}, content:[]
};
let data = loadData(), currentPage='home', selectedSurah=1, selectedDhikr='দরুদ শরিফ';
function loadData(){
  try {
    let saved=localStorage.getItem(KEY);
    if(!saved){
      const old=localStorage.getItem('insightHubV6Data');
      if(old){const parsed=JSON.parse(old);localStorage.setItem(KEY,JSON.stringify(parsed));saved=JSON.stringify(parsed);}
    }
    return {...structuredClone(defaults),...(saved?JSON.parse(saved):{})};
  } catch(e){return structuredClone(defaults);}
}
function save(){localStorage.setItem(KEY,JSON.stringify(data));}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function toast(msg){const el=document.createElement('div');el.className='toast';el.textContent=msg;document.body.append(el);setTimeout(()=>el.remove(),2200);}
const modules=[
 ['home','⌂','Dashboard'],['quran','۞','Al-Quran Pro'],['prayer','◷','Salah & Prayer'],['qibla','➤','Qibla Tracker'],
 ['hadith','▤','Hadith Library'],['dua','☼','Dua & Adhkar'],['tasbih','◎','Digital Tasbih'],['tracker','✓','Amal Tracker'],
 ['calendar','▦','Islamic Calendar'],['zakat','٪','Zakat Calculator'],['knowledge','✧','Knowledge Library'],['personal','▣','Personal Life'],
 ['studio','✎','Insight Studio'],['settings','⚙','Settings']
];
function renderNav(){
 const nav=$('#sideNav');
 nav.innerHTML=modules.map(m=>`<button class="side-nav-item ${currentPage===m[0]?'active':''}" data-page="${m[0]}"><span>${m[1]}</span><span>${m[2]}</span></button>`).join('');
 document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));
}
function go(page){currentPage=page==='more'?'more':page;$('#sidebar').classList.remove('open');renderNav();renderPage();document.querySelectorAll('#bottomNav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page || (page==='more'&&b.dataset.page==='more')));window.scrollTo(0,0);}
function head(title,sub='Your daily companion for faith and growth'){return `<div class="page-head"><div><div class="eyebrow">INSIGHT HUB • PREMIUM</div><h1>${title}</h1><p>${sub}</p></div></div>`;}
function card(title,body){return `<section class="card"><h3 style="margin:0 0 12px">${title}</h3>${body}</section>`;}
function home(){
 const done=Object.values(data.prayers[today()]||{}).filter(Boolean).length;
 const dhikr=Object.values(data.tasbih).reduce((a,b)=>a+(Number(b)||0),0);
 const hijri=new Intl.DateTimeFormat('en-u-ca-islamic',{day:'numeric',month:'long',year:'numeric'}).format(new Date());
 return `${head('আসসালামু আলাইকুম','আজকের দিনটি হোক ইবাদত, জ্ঞান ও কল্যাণে পরিপূর্ণ।')}
 <section class="hero"><div class="arabic">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div><h2>Welcome to Insight Hub</h2><p>একটি জায়গায় প্রয়োজনীয় ইসলামিক সহায়তা, ইবাদতের হিসাব এবং শেখার সরঞ্জাম।</p><div class="hero-meta"><span class="pill">${new Date().toLocaleDateString('bn-BD',{weekday:'long',day:'numeric',month:'long'})}</span><span class="pill">Hijri: ${esc(hijri)}</span></div></section>
 <div class="grid" style="margin-top:16px">
 ${[['◷',`${done}/5`,'আজকের নামাজ'],['۞',`${data.bookmarks.length}`,'Quran bookmarks'],['◎',dhikr.toLocaleString('bn-BD'),'মোট তাসবিহ']].map(x=>`<div class="card stat"><div class="stat-icon">${x[0]}</div><div><strong>${x[1]}</strong><small>${x[2]}</small></div></div>`).join('')}
 </div><h2 class="section-title">Explore your companion</h2><div class="grid">${modules.slice(1).map(m=>`<button class="module-card" data-page="${m[0]}"><span class="mi">${m[1]}</span><span><b>${m[2]}</b><small>Open section →</small></span></button>`).join('')}</div>
 <div class="notice">তথ্য ও ইবাদতের ক্ষেত্রে নির্ভরযোগ্য সূত্র যাচাই করুন। কিছু উন্নত সুবিধা পরবর্তী আপডেটে যুক্ত হবে।</div>`;
}
async function quran(){
 return `${head('Al-Quran Pro','১১৪টি সূরার তালিকা, আরবি পাঠ, অনুবাদ ও বুকমার্ক।')}
 <div class="grid two"><section class="card"><div class="field"><label>সূরা নির্বাচন</label><select id="surahSelect"><option>Loading surahs…</option></select></div><div class="btn-row"><button class="btn" id="loadSurah">সূরা খুলুন</button><button class="btn secondary" id="showBookmarks">বুকমার্ক (${data.bookmarks.length})</button></div></section><section class="card"><b>পাঠের অগ্রগতি</b><p class="muted">আপনার বুকমার্ক এই ডিভাইসে সংরক্ষিত থাকবে।</p><div class="progress"><i style="width:${Math.min(100,data.bookmarks.length*4)}%"></i></div><small class="muted">${data.bookmarks.length}টি বুকমার্ক সংরক্ষিত</small></section></div>
 <div id="quranResult" class="card" style="margin-top:14px"><div class="empty">সূরা নির্বাচন করে “সূরা খুলুন” চাপুন। ইন্টারনেট প্রয়োজন।</div></div>`;
}
const duaItems=[
 {title:'ঘুম থেকে জাগার দোয়া',ar:'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',meaning:'সমস্ত প্রশংসা আল্লাহর, যিনি আমাদের মৃত্যুর (ঘুমের) পর জীবিত করেছেন; আর তাঁর কাছেই পুনরুত্থান।',ref:'সহিহ বুখারি ৬৩১২'},
 {title:'খাবার শুরুর দোয়া',ar:'بِسْمِ اللَّهِ',meaning:'আল্লাহর নামে।',ref:'সুনান আবু দাউদ ৩৭৬৭'},
 {title:'ইস্তিগফার',ar:'أَسْتَغْفِرُ اللَّهَ',meaning:'আমি আল্লাহর কাছে ক্ষমা প্রার্থনা করছি।',ref:'সাধারণ ইস্তিগফারের বাক্য'},
 {title:'মসজিদে প্রবেশের দোয়া',ar:'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',meaning:'হে আল্লাহ, আমার জন্য আপনার রহমতের দরজাগুলো খুলে দিন।',ref:'সহিহ মুসলিম ৭১৩'}
];
function dua(){return `${head('Dua & Adhkar','প্রতিদিনের প্রয়োজনীয় দোয়া ও যিকির।')}<div class="list">${duaItems.map((d,i)=>`<article class="card"><b>${d.title}</b><div class="arabic-text">${d.ar}</div><p>${d.meaning}</p><small class="muted">সূত্র: ${d.ref}</small></article>`).join('')}</div><div class="notice">এই সংস্করণে নমুনা দোয়া দেওয়া হয়েছে; পূর্ণাঙ্গ যাচাইকৃত দোয়া-সংকলন পরবর্তী ডেটা প্যাকে যুক্ত হবে।</div>`;}
function tasbih(){const names=['দরুদ শরিফ','ইস্তিগফার','سُبْحَانَ اللَّهِ','الْحَمْدُ لِلَّهِ','اللَّهُ أَكْبَرُ','لَا إِلَٰهَ إِلَّا اللَّهُ'];const n=Number(data.tasbih[selectedDhikr]||0);return `${head('Digital Tasbih','একাধিক যিকিরের আলাদা কাউন্টার।')}<section class="card"><div class="field"><label>যিকির নির্বাচন</label><select id="dhikrSelect">${names.map(x=>`<option ${x===selectedDhikr?'selected':''}>${x}</option>`).join('')}</select></div><div class="tasbih-count" id="count">${n.toLocaleString('bn-BD')}</div><button class="circle-btn" id="countBtn" aria-label="Count">+1</button><div class="btn-row" style="justify-content:center"><button class="btn secondary" id="minusBtn">− 1</button><button class="btn danger" id="resetBtn">Reset</button></div><p class="muted" style="text-align:center">প্রতিটি যিকিরের হিসাব আলাদাভাবে সংরক্ষিত হয়।</p></section>`;}
function prayer(){return `${head('Salah & Prayer Center','আপনার শহরের নামাজের সময় ও দৈনিক নামাজ ট্র্যাকার।')}<section class="card"><div class="grid two"><div class="field"><label>শহর</label><input id="city" value="${esc(data.settings.city)}"></div><div class="field"><label>দেশ</label><input id="country" value="${esc(data.settings.country)}"></div></div><div class="field"><label>Calculation method</label><select id="method">${[['1','University of Islamic Sciences, Karachi'],['2','Islamic Society of North America'],['3','Muslim World League'],['4','Umm Al-Qura, Makkah']].map(x=>`<option value="${x[0]}" ${String(data.settings.method)===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></div><button class="btn" id="getTimes">নামাজের সময় দেখুন</button><div id="times" class="list" style="margin-top:12px"></div></section><h2 class="section-title">আজকের নামাজ ট্র্যাকার</h2><section class="card"><div class="list">${['Fajr','Dhuhr','Asr','Maghrib','Isha'].map(p=>`<label class="list-row prayer-check"><span>${p}</span><input type="checkbox" data-prayer="${p}" ${(data.prayers[today()]||{})[p]?'checked':''}></label>`).join('')}</div></section><div class="notice">সময় গণনার পদ্ধতি অনুযায়ী ফল ভিন্ন হতে পারে। স্থানীয় মসজিদের সময়কে অগ্রাধিকার দিন। আজান নোটিফিকেশন এখনো সক্রিয় নয়।</div>`;}
function qibla(){return `${head('Qibla Tracker','আপনার অবস্থান থেকে কিবলার আনুমানিক দিক নির্ণয়।')}<section class="card"><p>লোকেশন অনুমতি দিলে আপনার অবস্থানের ভিত্তিতে কিবলার bearing হিসাব হবে।</p><button class="btn" id="findQibla">কিবলার দিক নির্ণয়</button><div id="qiblaResult" class="empty">এখনো হিসাব করা হয়নি।</div></section><div class="notice">এটি bearing হিসাব, ফোনের live compass নয়। কম্পাস সেন্সর ও calibration এখনো যুক্ত হয়নি।</div>`;}
function tracker(){const tasks=['Fajr','Dhuhr','Asr','Maghrib','Isha','Quran','Tahajjud','Dhikr','Istighfar','Salawat'];const record=data.goals[today()]||{};return `${head('Worship & Amal Tracker','আজকের ইবাদত ও অভ্যাসের অগ্রগতি।')}<section class="card"><div class="list">${tasks.map(t=>`<label class="list-row prayer-check"><span>${t}</span><input type="checkbox" data-goal="${t}" ${record[t]?'checked':''}></label>`).join('')}</div><div class="progress" style="margin-top:16px"><i id="goalProgress" style="width:${tasks.filter(t=>record[t]).length/tasks.length*100}%"></i></div><p class="muted" id="goalText">${tasks.filter(t=>record[t]).length}/${tasks.length} completed</p></section><div class="notice">এটি ব্যক্তিগত স্মরণ ও ট্র্যাকিংয়ের ব্যবস্থা; কোনো ইবাদতের গ্রহণযোগ্যতার মাপকাঠি নয়।</div>`;}
function calendar(){const now=new Date();const hijri=new Intl.DateTimeFormat('bn-u-ca-islamic',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);return `${head('Islamic Calendar','গ্রেগরিয়ান ও হিজরি তারিখ।')}<section class="card"><div class="eyebrow">TODAY • HIJRI DATE</div><h2 style="font-size:27px">${hijri}</h2><p class="muted">Gregorian: ${now.toLocaleDateString('bn-BD',{dateStyle:'full'})}</p></section><div class="notice">চাঁদ দেখার ভিত্তিতে স্থানীয় হিজরি তারিখে পার্থক্য হতে পারে। রমজানের সাহরি-ইফতার ও বিশেষ দিনের নোটিফিকেশন এই সংস্করণে নেই।</div>`;}
function zakat(){return `${head('Zakat Calculator','প্রাথমিক হিসাবের সহায়ক। জটিল সম্পদের ক্ষেত্রে আলেমের পরামর্শ নিন।')}<section class="card"><div class="field"><label>যোগ্য নগদ ও অন্যান্য যাকাতযোগ্য সম্পদ (BDT)</label><input type="number" id="assets" min="0" value="0"></div><div class="field"><label>তাৎক্ষণিক পরিশোধযোগ্য দায় (BDT)</label><input type="number" id="debts" min="0" value="0"></div><div class="field"><label>নিসাব সীমা (BDT) — বর্তমান মূল্য যাচাই করে লিখুন</label><input type="number" id="nisab" min="0" value="0"></div><button class="btn" id="calcZakat">হিসাব করুন</button><div id="zakatResult" class="notice">হিসাবের ফল এখানে দেখা যাবে।</div></section><div class="notice">এটি স্বয়ংক্রিয় ফতোয়া নয়। স্বর্ণ-রৌপ্য, ব্যবসার মজুত, ঋণ, হাওল ও মাজহাবভেদে বিধান যাচাই করুন।</div>`;}
function notesPage(kind){const title=kind==='studio'?'Insight Studio':kind==='personal'?'Personal Life':'Knowledge Library';const list=data.notes.filter(n=>n.kind===kind);return `${head(title,kind==='studio'?'ইসলামিক কনটেন্ট আইডিয়া ও স্ক্রিপ্ট সংরক্ষণ।':'ব্যক্তিগত নোট ও শেখার বিষয় সংরক্ষণ।')}<section class="card"><div class="field"><label>শিরোনাম</label><input id="noteTitle" placeholder="শিরোনাম লিখুন"></div><div class="field"><label>বিস্তারিত</label><textarea id="noteBody" placeholder="এখানে লিখুন..."></textarea></div><button class="btn" id="saveNote">সংরক্ষণ</button></section><h2 class="section-title">সংরক্ষিত লেখা</h2><div class="list">${list.length?list.map(n=>`<article class="card"><b>${esc(n.title)}</b><p>${esc(n.body)}</p><button class="btn danger" data-delete-note="${n.id}">মুছুন</button></article>`).join(''):'<div class="empty">এখনো কিছু সংরক্ষণ করা হয়নি।</div>'}</div>`;}
function hadith(){return `${head('Hadith Library','হাদিসের নির্ভরযোগ্য জ্ঞান ও রেফারেন্স।')}<div class="grid two">${['সহিহ বুখারি','সহিহ মুসলিম','সুনান আবু দাউদ','জামে তিরমিজি','সুনান নাসাঈ','সুনান ইবনে মাজাহ'].map(x=>`<div class="card"><b>${x}</b><p class="muted">সংগ্রহের বিভাগ</p><span class="tag">ডেটাসেট প্রয়োজন</span></div>`).join('')}</div><div class="notice">এই ZIP-এ পূর্ণ হাদিসের মূল ডেটাবেস নেই। তাই কোনো হাদিস বা গ্রেড বানিয়ে দেখানো হচ্ছে না। যাচাইকৃত ডেটাসেট ও লাইসেন্স যাচাইয়ের পর সার্চ, অনুবাদ ও রেফারেন্স যুক্ত হবে।</div>`;}
function knowledge(){return `${head('Islamic Knowledge Library','বিষয়ভিত্তিক ইসলামি জ্ঞান শেখার বিভাগ।')}<div class="grid two">${[['আকিদা','বিশ্বাসের মৌলিক বিষয়'],['ফিকহ','ইবাদত ও দৈনন্দিন বিধান'],['সিরাত','রাসুল ﷺ-এর জীবন'],['সাহাবিদের জীবনী','সাহাবায়ে কেরামের জীবন'],['ইসলামের ইতিহাস','ইতিহাস ও সভ্যতা'],['ইসলামিক বই','পাঠ তালিকা ও নোট']].map(x=>`<div class="card"><b>${x[0]}</b><p class="muted">${x[1]}</p><span class="tag">কনটেন্ট লাইব্রেরি প্রস্তুত করতে হবে</span></div>`).join('')}</div>`;}
function settings(){return `${head('Settings','ভাষা, থিম, ব্যাকআপ ও ব্যক্তিগত সেটিংস।')}<section class="card"><div class="field"><label>ভাষা</label><select id="language"><option value="bn">বাংলা</option><option value="ar">العربية</option><option value="en">English</option></select></div><div class="field"><label>Theme</label><select id="themeSelect"><option value="light">Light</option><option value="dark">Dark</option></select></div><div class="btn-row"><button class="btn" id="backupBtn">Backup JSON</button><label class="btn secondary" for="restoreFile">Restore JSON</label><input id="restoreFile" type="file" accept="application/json" hidden></div></section><div class="notice">বর্তমানে অ্যাপের লেখা ও ট্র্যাকার এই ডিভাইসের browser storage-এ থাকে। ক্লাউড সিঙ্ক নেই। Backup নিয়মিত ডাউনলোড করে নিরাপদে রাখুন।</div><button class="btn danger" id="clearData">সব স্থানীয় ডেটা মুছুন</button>`;}
function more(){return `${head('Explore','Insight Hub-এর সব বিভাগ।')}<div class="grid">${modules.slice(1).map(m=>`<button class="module-card" data-page="${m[0]}"><span class="mi">${m[1]}</span><span><b>${m[2]}</b><small>Open section →</small></span></button>`).join('')}</div>`;}
function renderPage(){
 let html='';
 switch(currentPage){
 case 'home':html=home();break;case 'quran':html=quran();break;case 'prayer':html=prayer();break;case 'qibla':html=qibla();break;case 'hadith':html=hadith();break;case 'dua':html=dua();break;case 'tasbih':html=tasbih();break;case 'tracker':html=tracker();break;case 'calendar':html=calendar();break;case 'zakat':html=zakat();break;case 'knowledge':html=knowledge();break;case 'personal':html=notesPage('personal');break;case 'studio':html=notesPage('studio');break;case 'settings':html=settings();break;case 'more':html=more();break;default:html=home();
 }
 $('#main').innerHTML=html;bindPage();
}
function bindPage(){
 document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));
 if(currentPage==='quran') initQuran();
 if(currentPage==='tasbih'){
 $('#dhikrSelect').onchange=e=>{selectedDhikr=e.target.value;renderPage();};
 $('#countBtn').onclick=()=>{data.tasbih[selectedDhikr]=(Number(data.tasbih[selectedDhikr])||0)+1;save();$('#count').textContent=data.tasbih[selectedDhikr].toLocaleString('bn-BD');};
 $('#minusBtn').onclick=()=>{data.tasbih[selectedDhikr]=Math.max(0,(Number(data.tasbih[selectedDhikr])||0)-1);save();$('#count').textContent=data.tasbih[selectedDhikr].toLocaleString('bn-BD');};
 $('#resetBtn').onclick=()=>{if(confirm('এই যিকিরের কাউন্টার শূন্য করবেন?')){data.tasbih[selectedDhikr]=0;save();$('#count').textContent='০';}};
 }
 if(currentPage==='prayer'){
 $('#getTimes').onclick=getPrayerTimes;
 document.querySelectorAll('[data-prayer]').forEach(c=>c.onchange=()=>{data.prayers[today()]??={};data.prayers[today()][c.dataset.prayer]=c.checked;save();});
 }
 if(currentPage==='qibla')$('#findQibla').onclick=findQibla;
 if(currentPage==='tracker')document.querySelectorAll('[data-goal]').forEach(c=>c.onchange=()=>{data.goals[today()]??={};data.goals[today()][c.dataset.goal]=c.checked;save();const all=[...document.querySelectorAll('[data-goal]')];const n=all.filter(x=>x.checked).length;$('#goalProgress').style.width=(n/all.length*100)+'%';$('#goalText').textContent=`${n}/${all.length} completed`;});
 if(currentPage==='zakat')$('#calcZakat').onclick=()=>{const a=Number($('#assets').value)||0,d=Number($('#debts').value)||0,n=Number($('#nisab').value)||0,net=Math.max(0,a-d);$('#zakatResult').textContent=net<n?'আপনার দেওয়া নিসাবের নিচে; সাধারণ ২.৫% হিসাব প্রযোজ্য নাও হতে পারে।':`প্রাথমিক ২.৫% হিসাব: ৳${(net*.025).toLocaleString('en-BD',{maximumFractionDigits:2})}`;};
 if(['personal','studio'].includes(currentPage)){
 $('#saveNote').onclick=()=>{const title=$('#noteTitle').value.trim(),body=$('#noteBody').value.trim();if(!title&&!body)return toast('লেখা যোগ করুন');data.notes.unshift({id:Date.now(),kind:currentPage,title,body});save();renderPage();toast('সংরক্ষণ হয়েছে');};
 document.querySelectorAll('[data-delete-note]').forEach(b=>b.onclick=()=>{data.notes=data.notes.filter(n=>String(n.id)!==b.dataset.deleteNote);save();renderPage();});
 }
 if(currentPage==='settings'){
 $('#language').value=data.settings.language||'bn';$('#themeSelect').value=data.settings.theme||'light';
 $('#language').onchange=e=>{data.settings.language=e.target.value;save();toast('ভাষার পছন্দ সংরক্ষিত; পূর্ণ অনুবাদ ধাপে ধাপে যুক্ত হবে।');};
 $('#themeSelect').onchange=e=>setTheme(e.target.value);
 $('#backupBtn').onclick=backup;
 $('#restoreFile').onchange=restore;
 $('#clearData').onclick=()=>{if(confirm('সব স্থানীয় Insight Hub ডেটা মুছে ফেলবেন?')){localStorage.removeItem(KEY);data=structuredClone(defaults);save();renderPage();toast('স্থানীয় ডেটা মুছে ফেলা হয়েছে');}};
 }
}
async function initQuran(){
 const sel=$('#surahSelect');
 try{const r=await fetch('https://api.alquran.cloud/v1/surah');if(!r.ok)throw Error();const j=await r.json();sel.innerHTML=j.data.map(s=>`<option value="${s.number}" ${s.number===selectedSurah?'selected':''}>${s.number}. ${esc(s.englishName)} — ${esc(s.name)}</option>`).join('');}
 catch(e){sel.innerHTML='<option value="1">1. Al-Fatiha (network required)</option>';toast('সূরার তালিকা আনতে ইন্টারনেট প্রয়োজন');}
 $('#loadSurah').onclick=()=>{selectedSurah=Number(sel.value);loadSurah(selectedSurah);};
 $('#showBookmarks').onclick=()=>{const box=$('#quranResult');box.innerHTML=data.bookmarks.length?data.bookmarks.map(b=>`<div class="list-row"><span>Surah ${b.surah}, Ayah ${b.ayah}</span><button class="btn secondary" data-open-bookmark="${b.surah}">Open</button></div>`).join(''):'<div class="empty">কোনো বুকমার্ক নেই।</div>';box.querySelectorAll('[data-open-bookmark]').forEach(b=>b.onclick=()=>loadSurah(Number(b.dataset.openBookmark)));};
}
async function loadSurah(num){
 const box=$('#quranResult');box.innerHTML='<div class="empty">সূরা লোড হচ্ছে…</div>';
 try{
 const [ar,bn]=await Promise.all([fetch(`https://api.alquran.cloud/v1/surah/${num}`).then(r=>r.json()),fetch(`https://api.alquran.cloud/v1/surah/${num}/bn.bengali`).then(r=>r.json())]);
 if(ar.code!==200)throw Error();const trans=bn.data?.ayahs||[];
 box.innerHTML=`<h2>${esc(ar.data.name)} — ${esc(ar.data.englishName)}</h2><p class="muted">${esc(ar.data.englishNameTranslation)} • ${ar.data.numberOfAyahs} আয়াত</p>`+ar.data.ayahs.map((a,i)=>`<div class="ayah"><div class="arabic-text">${a.text} ۞ <small>${a.numberInSurah}</small></div><p>${esc(trans[i]?.text||'বাংলা অনুবাদ পাওয়া যায়নি')}</p><button class="btn secondary" data-bookmark="${a.numberInSurah}">☆ Bookmark</button></div>`).join('');
 box.querySelectorAll('[data-bookmark]').forEach(b=>b.onclick=()=>{const ayah=Number(b.dataset.bookmark);if(!data.bookmarks.some(x=>x.surah===num&&x.ayah===ayah))data.bookmarks.push({surah:num,ayah});save();b.textContent='★ Saved';});
 }catch(e){box.innerHTML='<div class="empty">সূরা লোড করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করুন।</div>';}
}
async function getPrayerTimes(){
 const city=$('#city').value.trim(),country=$('#country').value.trim(),method=$('#method').value;
 if(!city||!country)return toast('শহর ও দেশ লিখুন');
 data.settings={...data.settings,city,country,method:Number(method)};save();$('#times').innerHTML='<div class="empty">লোড হচ্ছে…</div>';
 try{const date=new Date(),url=`https://api.aladhan.com/v1/timingsByCity/${date.getDate()}-${date.getMonth()+1}-${date.getFullYear()}?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=${method}`;const r=await fetch(url),j=await r.json();if(j.code!==200)throw Error();const t=j.data.timings;$('#times').innerHTML=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'].map(k=>`<div class="list-row"><b>${k}</b><strong>${esc(t[k])}</strong></div>`).join('');}
 catch(e){$('#times').innerHTML='<div class="notice">সময় পাওয়া যায়নি। শহর, দেশ ও ইন্টারনেট সংযোগ পরীক্ষা করুন।</div>';}
}
function findQibla(){
 const out=$('#qiblaResult');if(!navigator.geolocation){out.textContent='এই ব্রাউজারে লোকেশন সাপোর্ট নেই।';return;}
 out.textContent='আপনার অবস্থান নেওয়া হচ্ছে…';navigator.geolocation.getCurrentPosition(pos=>{const lat=pos.coords.latitude,lon=pos.coords.longitude,kaabaLat=21.4225,kaabaLon=39.8262,rad=x=>x*Math.PI/180, y=Math.sin(rad(kaabaLon-lon)),x=Math.cos(rad(lat))*Math.tan(rad(kaabaLat))-Math.sin(rad(lat))*Math.cos(rad(kaabaLon-lon)),bearing=(Math.atan2(y,x)*180/Math.PI+360)%360;out.innerHTML=`<h2 style="font-size:34px;color:var(--green)">${bearing.toFixed(1)}°</h2><p>উত্তর দিক থেকে clockwise bearing</p><small class="muted">GPS accuracy: ±${Math.round(pos.coords.accuracy)} m</small>`;},()=>out.textContent='লোকেশন অনুমতি পাওয়া যায়নি। Browser settings থেকে অনুমতি দিন।',{enableHighAccuracy:true,timeout:12000});
}
function setTheme(theme){data.settings.theme=theme;save();document.documentElement.dataset.theme=theme;$('#themeBtn').textContent=theme==='dark'?'☀':'☾';const s=$('#themeSelect');if(s)s.value=theme;}
function backup(){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='insight-hub-backup.json';a.click();URL.revokeObjectURL(a.href);}
function restore(e){const f=e.target.files[0];if(!f)return;const reader=new FileReader();reader.onload=()=>{try{const parsed=JSON.parse(reader.result);if(!parsed||typeof parsed!=='object')throw Error();data={...structuredClone(defaults),...parsed};save();renderPage();toast('Backup restore হয়েছে');}catch(err){toast('সঠিক backup JSON নয়');}};reader.readAsText(f);}
$('#themeBtn').onclick=()=>setTheme(data.settings.theme==='dark'?'light':'dark');
$('#menuBtn').onclick=()=>$('#sidebar').classList.toggle('open');
$('#bottomNav').addEventListener('click',e=>{const b=e.target.closest('[data-page]');if(b)go(b.dataset.page);});
setTheme(data.settings.theme||'light');renderNav();go('home');
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(err=>console.warn('SW registration failed',err)));
})();