# Insight Hub V7.1 update package

Upload these six files to the existing `v7-premium` branch root, replacing matching files. Keep the existing `icons/` directory.

## Changes in this update
- Date-keyed worship tracker with editable past dates and monthly history.
- Quran page no longer returns an async Promise as HTML. First-stage 15-surah list; users can download individual surahs (Arabic + Bengali translation) into IndexedDB for offline reading.
- Qibla bearing plus device-orientation compass where the browser/device exposes a usable sensor. GPS and sensor permission are required; sensor support differs by device.
- Hijri date displays Arabic month names using Arabic locale and Umm al-Qura calendar, with Asia/Dhaka timezone.
- Service worker cleanup is limited to V7.1 cache names and does not delete V6 caches.

## Important limitations
- Offline Quran download requires internet for the initial download. Offline data is stored in this browser/device's IndexedDB and is not included in JSON backup.
- Only the first 15 planned surahs are listed in this stage; later updates will add the remaining surahs.
- Some Android browsers do not expose a compass sensor or require user permission. Bearing remains available when GPS works.
- Verify on the actual phone before treating this as a final production release.


V7.1 Qibla fix: the Qibla page now uses one button to request location and motion/orientation permission, calculate the GPS Qibla bearing, and follow device compass heading when the browser exposes a supported sensor. Devices without a usable compass show the GPS bearing with a clear limitation notice; this cannot be guaranteed on every phone/browser.
