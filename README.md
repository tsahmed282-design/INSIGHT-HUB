# Insight Hub V7 Premium — GitHub Upload Package

## এই ZIP-এ কী আছে
- `index.html`
- `style.css`
- `app.js`
- `manifest.json`
- `sw.js`
- `README.md`

## GitHub-এ আপলোডের আগে
1. V6-এর `icons` ফোল্ডারটি অক্ষত রাখবে। এই ZIP-এ icon image নেই; V6-এর `icons/icon-192.png`, `icons/icon-512.png` এবং Apple touch icon থাকলে সেগুলো ব্যবহার হবে।
2. `v7-premium` নামে V6-এর `v6-premium` branch থেকে নতুন branch তৈরি করো।
3. এই ZIP-এর ছয়টি ফাইল V7 branch-এর root-এ upload/replace করো। `icons` folder delete করবে না।
4. GitHub Pages-এর live branch এখনই পাল্টাবে না। আগে V7 branch-এ code upload সম্পন্ন করো। V6 live রাখতে চাইলে Pages source পরিবর্তন কোরো না।
5. Upload শেষে Pages branch V7-তে বদলালে একই Pages URL-এ V7 দেখা যাবে এবং V6 branch-এ محفوظ থাকবে। আগে V7 test করার আলাদা preview hosting ব্যবস্থা লাগতে পারে।

## এই সংস্করণে কার্যকর
- Responsive dashboard ও module navigation
- Light/Dark theme
- V6 local data থেকে V7 storage migration চেষ্টা
- Quran: online API থেকে সূরার তালিকা, আরবি পাঠ, বাংলা অনুবাদ ও local bookmark
- Prayer times: AlAdhan API city/country calculation
- Daily prayer tracker
- Qibla bearing: geolocation-based calculation (live compass নয়)
- Multi-counter tasbih
- Sample duas with references
- Daily amal checklist
- Hijri date display
- Basic zakat arithmetic helper
- Personal notes / Insight Studio notes
- JSON backup and restore
- Basic shell caching for app files

## এখনো সম্পূর্ণ নয় / পরবর্তী কাজ
- পূর্ণ অফলাইন কুরআন ও অনুবাদ ডাউনলোড
- Quran audio, recitation repeat and audio controls
- পূর্ণ যাচাইকৃত hadith database, translations, grading and search
- পূর্ণাঙ্গ Dua & Adhkar dataset and advanced categories
- Live compass sensor calibration
- Adhan notifications and prayer reminders
- Accurate Hijri events, Ramadan suhoor/iftar and notifications
- Gold/silver live nisab values and detailed fiqh zakat rules
- Knowledge library's researched content
- Full Bengali/Arabic/English UI translation
- Cloud sync and encrypted multi-device backup

## গুরুত্বপূর্ণ
এই ZIP একটি V7 implementation foundation; সম্পূর্ণ তালিকার সব সুবিধা এখনই সম্পন্ন নয়। API-based Quran and prayer features need internet. Prayer calculation methods can differ; local mosque timetable should be checked. Hadith text is intentionally not fabricated. Before public release, test on Android Chrome and verify Islamic references with qualified sources.

## Rollback
V6 branch আলাদা করে রেখে দাও। কোনো সমস্যা হলে GitHub Pages source আবার `v6-premium` branch-এ ফেরত দিলে V6 live করা যাবে.
