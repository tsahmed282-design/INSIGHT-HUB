const $=id=>document.getElementById(id), today=()=>new Date().toISOString().slice(0,10), key='insightHubData';
let data=JSON.parse(localStorage.getItem(key)||'{}'); const day=()=>data[today()]||(data[today()]={prayers:{},quran:0,study:{},dhikr:{},times:{},tahajjud:false});
const save=()=>localStorage.setItem(key,JSON.stringify(data));
const prayerNames=['ফজর','যোহর','আসর','মাগরিব','ইশা'];
$('dateLine').textContent=new Intl.DateTimeFormat('bn-BD',{dateStyle:'full'}).format(new Date());
const hours=new Date().getHours();$('greeting').textContent=hours<11?'সুপ্রভাত! আজকের দিনটি ইবাদতে শুরু হোক।':hours<16?'দিনের কাজের ফাঁকে রবকে স্মরণ করো।':hours<19?'আলহামদুলিল্লাহ, দিনের হিসাব নাও।':'রাতের আগে নিজের আমলগুলো গুছিয়ে নাও।';
const duas=[
['رَبِّ زِدْنِي عِلْمًا','হে আমার রব! আমার জ্ঞান বৃদ্ধি করে দিন।','সূরা ত্ব-হা ২০:১১৪'],
['اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي','হে আল্লাহ! আমাকে ক্ষমা করুন এবং আমার প্রতি দয়া করুন।','সহিহ মুসলিমে বর্ণিত দোয়ার অংশ'],
['رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ','হে আমাদের রব! দুনিয়াতে কল্যাণ দিন, আখিরাতেও কল্যাণ দিন এবং আগুনের শাস্তি থেকে রক্ষা করুন।','সূরা আল-বাকারা ২:২০১'],
['اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ','হে আল্লাহ! আপনার যিকির, আপনার শুকরিয়া এবং সুন্দরভাবে ইবাদত করতে আমাকে সাহায্য করুন।','সুনান আবু দাউদ ১৫২২']
];let di=hours%duas.length;function showDua(){let d=duas[di];$('duaArabic').textContent=d[0];$('duaMeaning').textContent=d[1];$('duaSource').textContent=d[2]}showDua();$('nextDua').onclick=()=>{di=(di+1)%duas.length;showDua()};
function render(){let d=day();$('prayers').innerHTML=prayerNames.map(n=>`<label><input type="checkbox" data-prayer="${n}" ${d.prayers[n]?'checked':''}> ${n}</label>`).join('');document.querySelectorAll('[data-prayer]').forEach(x=>x.onchange=()=>{d.prayers[x.dataset.prayer]=x.checked;save();progress()});$('quranPages').value=d.quran||'';$('quranStatus').textContent=d.quran?`আজ ${d.quran} পৃষ্ঠা পড়া হয়েছে।`:'';$('studyTask').value=d.study.task||'';$('studyMins').value=d.study.mins||'';$('studyStatus').textContent=d.study.task?`${d.study.task} · ${d.study.mins||0} মিনিট`:'';$('tahajjud').checked=!!d.tahajjud;$('salawat').value=d.dhikr.salawat||'';$('istighfar').value=d.dhikr.istighfar||'';$('goal').value=d.goal||'';$('journal').value=d.journal||'';prayerNames.forEach(n=>{});$('times').innerHTML=['ফজর','সূর্যোদয়','যোহর','আসর','মাগরিব','ইশা'].map(n=>`<label>${n}<input type="time" data-time="${n}" value="${d.times[n]||''}"></label>`).join('');progress();report()}
function progress(){let d=day(),n=prayerNames.filter(p=>d.prayers[p]).length;$('prayerBar').style.width=(n/5*100)+'%'}
$('saveQuran').onclick=()=>{day().quran=+$('quranPages').value||0;save();render()};
$('saveStudy').onclick=()=>{day().study={task:$('studyTask').value,mins:+$('studyMins').value||0};save();render()};
$('saveTahajjud').onclick=()=>{day().tahajjud=$('tahajjud').checked;save();render()};
$('saveDhikr').onclick=()=>{day().dhikr={salawat:+$('salawat').value||0,istighfar:+$('istighfar').value||0};save();alert('যিকিরের হিসাব সংরক্ষিত হয়েছে।')};
$('saveGoal').onclick=()=>{day().goal=$('goal').value;save();$('goalStatus').textContent='লক্ষ্য সংরক্ষিত হয়েছে।'};
$('saveJournal').onclick=()=>{day().journal=$('journal').value;save();alert('নোট সংরক্ষিত হয়েছে।')};
$('saveTimes').onclick=()=>{document.querySelectorAll('[data-time]').forEach(x=>day().times[x.dataset.time]=x.value);save();alert('নামাজের সময় সংরক্ষিত হয়েছে।')};
function report(){let month=today().slice(0,7),ds=Object.entries(data).filter(([k])=>k.startsWith(month)).map(x=>x[1]);let prayers=ds.reduce((a,d)=>a+Object.values(d.prayers||{}).filter(Boolean).length,0),pages=ds.reduce((a,d)=>a+(d.quran||0),0);$('reportText').textContent=`এই মাসে ট্র্যাক করা হয়েছে ${ds.length} দিন · নামাজের চেক ${prayers}টি · কুরআন ${pages} পৃষ্ঠা।`}
$('reportBtn').onclick=report;
$('backup').onclick=()=>{let blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='insight-hub-backup.json';a.click();URL.revokeObjectURL(a.href)};
$('restoreFile').onchange=async e=>{try{let obj=JSON.parse(await e.target.files[0].text());if(!obj||typeof obj!=='object')throw 0;data=obj;save();render();alert('Backup restore হয়েছে।')}catch{alert('ফাইলটি সঠিক backup নয়।')}};
render();
let deferred;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('installBtn').hidden=false});$('installBtn').onclick=async()=>{if(deferred){deferred.prompt();deferred=null}else alert('Chrome menu থেকে Install app / Add to Home screen দেখুন।')};
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));