# Insight Hub V7.2 Update

Upload the six root files (`index.html`, `style.css`, `app.js`, `manifest.json`, `sw.js`, `README.md`) and the `icons/` folder to the root of the existing `v7-premium` branch. Keep any existing user data in the browser; do not clear site data.

## V7.2 updates
- Qibla bearing now displays one of 16 compass directions, in addition to degrees. Live rotation still depends on browser/device sensor support.
- Prayer times can be requested using GPS coordinates or city/country. GPS requires permission and internet access.
- Home shows current/next prayer and a live countdown when today's prayer times have been loaded and saved.
- Tracker retains date-keyed records and monthly history; the report also summarizes the first week of the selected month.
- Tasbih supports tapping unused space within the active Tasbih page, as well as the +1 button. Controls are excluded. It cannot count while the app is closed or phone is locked.
- Service worker uses a V7.2 cache namespace and does not delete V6/V7.1 caches.

## Notes
The app is still a PWA, not an APK. Prayer calculations depend on the selected AlAdhan method; confirm local timings with a trusted local timetable. GPS/compass behavior must be tested on the target phone/browser. This package does not claim full Quran or Hadith datasets.
