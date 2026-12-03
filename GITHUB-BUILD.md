# Build the APK on GitHub (no Android Studio needed)

GitHub builds and signs the APK for you in the cloud, and attaches it to a Release.
The in-app "Check for updates" then finds new versions automatically.

## One-time setup
1. Create a free GitHub account and a **new repository** (for example `ApartmentMaintenance`).
   Private is fine. Releases of a private repo can't be downloaded by the app's update check,
   so choose **Public** if you want "Check for updates" to work (the repo holds no resident data).
2. Upload the contents of this folder to the repository (keep the hidden `.github` folder).
   Easiest on a computer: unzip, then in the repo click Add file > Upload files and drag everything in.
3. Add the 3 signing secrets: repo > Settings > Secrets and variables > Actions > New repository secret.
   Names and values are in `signing-secrets-PRIVATE.txt`: `KEY_ALIAS`, `KEYSTORE_PASSWORD`, `KEYSTORE_BASE64`.
   Keep `release.jks` and the secrets file safe (Drive + a second place). Lose them and later updates cannot install over the old app.

## Build the first APK
1. Repo > Releases > Draft a new release > choose a tag: type `v1.1.0` > Create new tag > Publish release.
2. Repo > Actions: watch "Build APK" run (about 5-10 minutes).
3. When it turns green, open the release: the signed APK `ApartmentMaintenance-1.1.0.apk` is attached.
4. Download it on the phone and install (allow "Install unknown apps" once).

## Every later update
1. Change `www/index.html` (or ask Claude for a new one), upload it to the repo.
2. Publish a new release with a higher tag, for example `v1.2.0`.
3. In the app: side menu > Check for updates (first time enter your repo as `owner/name`).
Back up from the side menu before updating. The app version number is set from the tag automatically.

## If the build fails
Open the failed run in the Actions tab, copy the red error text and send it to Claude.

## Notes on the app lock
- PIN lock works everywhere. Fingerprint / face needs the installed app (not the browser preview)
  and a fingerprint or face already set up in the phone settings.
- If the build fails at `npm install` on the biometric package, send the error text to Claude.
- The PIN is stored only on the phone and is not part of backups. If it is forgotten, reinstall
  the app and use Restore with the latest backup file.

## Version 1.2.1 changes
- Forgot PIN now works (it was hidden behind the lock screen). It asks the secret question and then shows the PIN or lets you set a new one.
- Fingerprint / face: the app now asks the phone for the permission and shows the exact reason if it cannot turn on.
- New icon: long-shot apartments, elbows and wrists together, palms up in a bowl shape holding the gear.
