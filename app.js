const $=id=>document.getElementById(id);
const todayKey=()=>new Date().toISOString().slice(0,10);
const blank=()=>({days:{},tasks:[],goals:[],study:[],hifz:[],contents:[],journal:{},notes:{},tahajjud:{},sleep:{}});
let db;try{db=JSON.parse(localStorage.getItem('insightHubV4')||'null')||blank()}catch{db=blank()}
function save(){localStorage.setItem('insightHubV4',JSON.stringify(db));render()}
function day(){return db.days[todayKey()]||(db.days[todayKey()]={prayers:{},quran:0,juz:0,dhikr:{salawat:0,istighfar:0,subhan:0},sunnah:{}})}
const prayers=['ফজর','যোহর','আসর','মাগরিব','ইশা'];
const sunnahs=['সকাল-সন্ধ্যার যিকির','কুরআন তিলাওয়াত','মা-বাবার খোঁজ নেওয়া','সদাচরণ','ঘুমের আগে দোয়া'];
const duas=[
['رَبِّ زِدْنِي عِلْمًا','হে আমার রব! আমার জ্ঞান বৃদ্ধি করুন।','সূরা ত্ব-হা ২০:১১৪'],
['رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ','হে আমাদের রব! আমাদের দুনিয়ায় কল্যাণ দিন, আখিরাতেও কল্যাণ দিন এবং আগুনের শাস্তি থেকে রক্ষা করুন।','সূরা আল-বাকারা ২:২০১'],
['اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ','হে আল্লাহ! আপনার যিকির, আপনার শুকরিয়া এবং সুন্দরভাবে আপনার ইবাদত করতে আমাকে সাহায্য করুন।','সুনান আবু দাউদ ১৫২২'],
['اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى','হে আল্লাহ! আমি আপনার কাছে হিদায়াত, তাকওয়া, পবিত্রতা ও অভাবমুক্তি চাই।','সহিহ মুসলিম ২৭২১'],
['رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ','হে আমাদের রব! হিদায়াত দেওয়ার পর আমাদের অন্তরকে বক্র করবেন না এবং আপনার পক্ষ থেকে আমাদের রহমত দান করুন। নিশ্চয়ই আপনি মহাদাতা।','সূরা আলে ইমরান ৩:৮'],
['لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ','আপনি ছাড়া কোনো উপাস্য নেই। আপনি পবিত্র। নিশ্চয়ই আমি জালিমদের অন্তর্ভুক্ত ছিলাম।','সূরা আল-আম্বিয়া ২১:৮৭'],
['رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ','হে আমার রব! আপনি আমার প্রতি যে কল্যাণই নাজিল করবেন, আমি তার মুখাপেক্ষী।','সূরা আল-কাসাস ২৮:২৪'],
['اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ','হে আল্লাহ! আমি আপনার কাছে দুনিয়া ও আখিরাতে ক্ষমা ও নিরাপত্তা/সুস্থতা চাই।','সুনান আবু দাউদ ৫০৭৪'],
['اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ','হে আল্লাহ! আমি দুশ্চিন্তা ও বিষণ্নতা থেকে আপনার আশ্রয় চাই।','সহিহ বুখারি ৬৩৬৯'],
['رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا','হে আমাদের রব! আমাদের গুনাহ ও কাজে সীমালঙ্ঘন ক্ষমা করুন এবং আমাদের পা দৃঢ় রাখুন।','সূরা আলে ইমরান ৩:১৪৭'],
['اللَّهُمَّ اهْدِنِي وَسَدِّدْنِي','হে আল্লাহ! আমাকে সঠিক পথ দেখান এবং আমাকে সঠিক ও দৃঢ় রাখুন।','সহিহ মুসলিম ২৭২৫'],
['رَبِّ اغْفِرْ وَارْحَمْ وَأَنْتَ خَيْرُ الرَّاحِمِينَ','হে আমার রব! ক্ষমা করুন ও দয়া করুন। আপনিই সর্বশ্রেষ্ঠ দয়ালু।','সূরা আল-মু’মিনুন ২৩:১১৮']
];
let lastDuaIndex=Number(localStorage.getItem('insightHubLastDua')??'-1');
let duaIndex=Math.floor(Math.random()*duas.length);
if(duas.length>1 && duaIndex===lastDuaIndex) duaIndex=(duaIndex+1)%duas.length;
localStorage.setItem('insightHubLastDua',String(duaIndex));
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function render(){
 let d=day(),pc=prayers.filter(p=>d.prayers[p]).length;
 $('prayerStat').textContent=pc+'/5';$('homePrayer').textContent=pc+'/5';$('prayerBar').style.width=pc*20+'%';
 $('quranStat').textContent=d.quran;$('homeQuran').textContent=d.quran+' পৃষ্ঠা';$('quranBar').style.width=Math.min(100,d.quran/Math.max(1,Number($('qGoal').value||604))*100)+'%';
 let mins=db.study.filter(x=>x.date===todayKey()).reduce((a,x)=>a+x.minutes,0);
 $('studyStat').textContent=mins;$('homeStudy').textContent=mins+' মিনিট';$('studyBar').style.width=Math.min(100,mins/180*100)+'%';
 $('prayers').innerHTML=prayers.map(p=>`<label><input type="checkbox" data-prayer="${p}" ${d.prayers[p]?'checked':''}> ${p}</label>`).join('');
 $('sunnah').innerHTML=sunnahs.map(p=>`<label><input type="checkbox" data-sunnah="${p}" ${d.sunnah[p]?'checked':''}> ${p}</label>`).join('');
 $('salawatCount').textContent=d.dhikr.salawat;$('istighfarCount').textContent=d.dhikr.istighfar;$('subhanCount').textContent=d.dhikr.subhan;
 $('quranTotal').textContent='আজকের পৃষ্ঠা: '+d.quran+' · মোট লক্ষ্য: '+($('qGoal').value||604);
 $('studyTotal').textContent=mins+' মিনিট';$('studyList').innerHTML=db.study.filter(x=>x.date===todayKey()).map(x=>`<li>${esc(x.subject)} — ${x.minutes} মিনিট</li>`).join('')||'<li>আজকের পড়াশোনা যোগ করা হয়নি।</li>';
 $('taskList').innerHTML=db.tasks.map((x,i)=>`<li><label class="check"><input type="checkbox" data-task="${i}" ${x.done?'checked':''}> ${esc(x.text)}</label></li>`).join('');
 $('goalList').innerHTML=db.goals.map((x,i)=>`<li><label class="check"><input type="checkbox" data-goal="${i}" ${x.done?'checked':''}> ${esc(x.text)}</label></li>`).join('');
 $('contentList').innerHTML=db.contents.map(x=>`<li><b>${esc(x.title)}</b><br>${esc(x.headline)}</li>`).join('')||'<li>এখনো কোনো আইডিয়া নেই।</li>';
 $('hifzLog').textContent=db.hifz.slice(-5).map(x=>x.date+': নতুন—'+x.n+'; রিভিশন—'+x.r).join('\n')||'এখনো কোনো রেকর্ড নেই।';
 $('report').innerHTML=`আজকের নামাজ: ${pc}/5<br>আজকের কুরআন: ${d.quran} পৃষ্ঠা<br>আজকের পড়াশোনা: ${mins} মিনিট<br>মোট সংরক্ষিত কাজ: ${db.tasks.length}<br>মোট কনটেন্ট আইডিয়া: ${db.contents.length}`;
 $('tahajjudWeek').textContent='এই সপ্তাহে চিহ্নিত রাত: '+Object.values(db.tahajjud).filter(Boolean).length+'/2';
}
$('today').textContent=new Date().toLocaleDateString('bn-BD',{weekday:'long',day:'numeric',month:'long'});
let hr=new Date().getHours();$('greeting').textContent=hr<12?'সুপ্রভাত — আসসালামু আলাইকুম':hr<17?'শুভ অপরাহ্ণ — আসসালামু আলাইকুম':'শুভ সন্ধ্যা — আসসালামু আলাইকুম';$('welcome').textContent=$('greeting').textContent;
function showDua(){$('duaArabic').textContent=duas[duaIndex][0];$('duaMeaning').textContent=duas[duaIndex][1];$('duaSource').textContent=duas[duaIndex][2]}showDua();
$('nextDua').onclick=()=>{duaIndex=(duaIndex+1)%duas.length;localStorage.setItem('insightHubLastDua',String(duaIndex));showDua()};
$('tabs').onclick=e=>{let b=e.target.closest('button[data-tab]');if(!b)return;document.querySelectorAll('.bottom-nav button').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('.pane').forEach(x=>x.classList.toggle('active',x.id===b.dataset.tab));window.scrollTo({top:0,behavior:'smooth'})};
document.addEventListener('change',e=>{if(e.target.dataset.prayer){day().prayers[e.target.dataset.prayer]=e.target.checked;save()}if(e.target.dataset.sunnah){day().sunnah[e.target.dataset.sunnah]=e.target.checked;save()}if(e.target.dataset.task!==undefined){db.tasks[+e.target.dataset.task].done=e.target.checked;save()}if(e.target.dataset.goal!==undefined){db.goals[+e.target.dataset.goal].done=e.target.checked;save()}});
document.querySelectorAll('[data-counter]').forEach(b=>b.onclick=()=>{let k=b.dataset.counter;day().dhikr[k]++;save()});
$('resetDhikr').onclick=()=>{if(confirm('আজকের যিকির কাউন্টার রিসেট করবে?')){day().dhikr={salawat:0,istighfar:0,subhan:0};save()}};
$('saveQuran').onclick=()=>{day().quran=Math.max(0,+$('qPages').value||0);day().juz=Math.max(0,+$('qJuz').value||0);save()};
$('resetTahajjud').onclick=()=>{if(confirm('সাপ্তাহিক তাহাজ্জুদের হিসাব রিসেট করবে?')){db.tahajjud={};save()}};
$('tahajjud').onchange=e=>{db.tahajjud[todayKey()]=e.target.checked;save()};
$('addStudy').onclick=()=>{let subject=$('studySubject').value.trim(),minutes=+$('studyMinutes').value;if(!subject||minutes<1)return alert('বিষয় ও সময় লিখো।');db.study.push({subject,minutes,date:todayKey()});$('studySubject').value='';$('studyMinutes').value='';save()};
$('saveHifz').onclick=()=>{db.hifz.push({date:todayKey(),n:$('hifzNew').value,r:$('hifzRev').value});$('hifzNew').value='';$('hifzRev').value='';save()};
$('addTask').onclick=()=>{let t=$('taskInput').value.trim();if(t){db.tasks.push({text:t,done:false});$('taskInput').value='';save()}};
$('addGoal').onclick=()=>{let t=$('goalInput').value.trim();if(t){db.goals.push({text:t,done:false});$('goalInput').value='';save()}};
$('saveSleep').onclick=()=>{db.sleep[todayKey()]={sleep:$('sleepTime').value,wake:$('wakeTime').value};save();alert('রুটিন সংরক্ষিত হয়েছে।')};
$('saveJournal').onclick=()=>{db.journal[todayKey()]=$('journal').value;save();alert('জার্নাল সংরক্ষিত হয়েছে।')};
$('saveQuick').onclick=()=>{db.notes[todayKey()]=$('quickNote').value;save();alert('নোট সংরক্ষিত হয়েছে।')};
$('saveContent').onclick=()=>{let title=$('contentTitle').value.trim();if(!title)return alert('শিরোনাম লিখো।');db.contents.push({title,headline:$('contentHeadline').value,script:$('contentScript').value});$('contentTitle').value=$('contentHeadline').value=$('contentScript').value='';save()};
$('exportData').onclick=()=>{let a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'}));a.href=u;a.download='insight-hub-backup.json';a.click();URL.revokeObjectURL(u)};
$('importData').onchange=async e=>{try{let x=JSON.parse(await e.target.files[0].text());if(!x.days)throw Error();db=x;save();alert('Backup Restore সফল হয়েছে।')}catch{alert('এই Backup ফাইলটি পড়া যাচ্ছে না।')}};
$('clearData').onclick=()=>{if(confirm('সতর্কতা: সব সংরক্ষিত তথ্য মুছে যাবে। আগে Backup নিয়েছ?')){localStorage.removeItem('insightHubV4');db=blank();save()}};
let deferred;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('installBtn').hidden=false});
$('installBtn').onclick=async()=>{if(deferred){deferred.prompt();await deferred.userChoice;deferred=null}else alert('Chrome-এর মেনু থেকে Install app / Add to Home screen নির্বাচন করো।')};
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(err=>console.log('SW registration failed',err)))}
render();