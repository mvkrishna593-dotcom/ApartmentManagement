# Apartment Maintenance – build the Android APK

This is an offline app. All data stays on the Secretary's phone.
Backup = share-sheet file saved to your own Google Drive.

## Try it first (no install)
Open `www/index.html` in Chrome on a computer or phone. Everything works
except the share sheet (it downloads the file instead).

## One-time setup on a computer (Windows / Mac / Linux)
1. Install **Node.js (LTS)** from nodejs.org.
2. Install **Android Studio** from developer.android.com/studio (it installs the Android SDK and Java).

## Build
Open a terminal in this folder, then:

    npm install
    npx cap add android
    npx capacitor-assets generate --android --iconBackgroundColor "#0f2a2a"
    npx cap sync android
    npx cap open android

Android Studio opens. Wait for Gradle to finish, then:
**Build > Build Bundle(s) / APK(s) > Build APK(s)**
Click "locate" in the popup: `app-debug.apk` is the file to install.

## Install on the phone
Copy the APK to the phone (WhatsApp to yourself / Drive / USB), tap it, allow
"Install unknown apps" for the app you opened it from, and install.

## After changing www/index.html
    npx cap sync android
then build the APK again.

## If a step fails
- Version error on `npm install`: run
  `npm install @capacitor/core@latest @capacitor/android@latest @capacitor/cli@latest @capacitor/filesystem@latest @capacitor/share@latest`
- Icon step fails: skip it; the app still builds with the default icon.
- Keep a copy of the APK and of the project folder somewhere safe (Drive).

## Using the app
- Side menu (☰ or your photo): edit profile and photo, apartment name and monthly charge,
  **Backup** (opens the share sheet: choose *Drive* > Save) and **Restore**.
- Report tab: **Preview PDF** shows the page first; **Share / Save PDF** sends it.
- Back up after every month-end. If the phone is lost, install the app on the new phone and Restore.

## Publishing an update (so the app's "Check for updates" finds it)
1. In `www/index.html` change `APP_VERSION` (for example `1.2.0`) and rebuild the APK.
2. On GitHub, open your repository for this app > Releases > Draft a new release.
3. Tag it `v1.2.0`, attach the APK file, and publish.
4. In the app: side menu > Check for updates. The first time it asks for the repository as `owner/name`.
5. Always build the APK on the same computer, so the new APK installs over the old one and keeps the data.
   Back up from the side menu before every update.
