# Yashvi Fashion Android app

Android app (WebView) that bundles the Yashvi Fashion website from the repo root. Works offline; cart, wishlist and account stay saved on the phone. Only permission: Internet (granted automatically, no popup).

## Get the APK with GitHub (no software needed)

1. One time setup: in the main `yashvifashion` folder create the folder `.github/workflows` and move `android-app/android-apk.yml` into it.
   Terminal: `mkdir -p .github/workflows && mv android-app/android-apk.yml .github/workflows/`
2. Push this whole folder to GitHub (see the main README).
3. Open the repo on GitHub > **Actions** tab > **Build Android APK**. It runs on every push to `main` (or click **Run workflow**).
4. When it turns green (about 3 to 5 minutes), open the run and download **YashviFashion-apk** under Artifacts. Unzip it to get `YashviFashion.apk`.

## Or build on your computer with Android Studio

1. Install Android Studio (free): https://developer.android.com/studio
2. File > Open > select the `android-app` folder. Let it sync.
3. Build > Build App Bundle(s) / APK(s) > Build APK(s). APK: `android-app/app/build/outputs/apk/`.

## Install on the phone

1. Copy `YashviFashion.apk` to the phone (WhatsApp to yourself, Google Drive, or USB).
2. Tap it. Android asks once to allow installs from that app (Files, Chrome or Drive): tap **Settings > Allow from this source**, go back, tap **Install**.
3. If Play Protect shows "Unsafe app blocked" or "unknown developer", tap **More details > Install anyway**. This appears for any APK not from the Play Store.

## Updating the app

Edit the website files, bump `versionCode` and `versionName` in `app/build.gradle`, push, and install the new APK over the old one.
Before publishing on the Play Store, create your own signing key (Android Studio: Build > Generate Signed App Bundle).
