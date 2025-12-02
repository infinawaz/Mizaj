# Mizaj (مزاج) 🎶

**Mizaj** is a premium, ad-free Android music streaming app built with React Native. It is designed to reflect your mood ("Mizaj") through music.

## Features

- **Mood-Based Discovery**: Trending and Recommended tracks.
- **Ad-Free Experience**: Pure music, no interruptions.
- **Premium UI**: Dark mode, glassmorphism-inspired design.
- **Pluggable Music API**: Currently running with a **Mock Provider** for immediate testing.

## Prerequisites

- Node.js >= 18
- JDK 17
- Android Studio & Android SDK

## Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run on Android Emulator/Device**:
    ```bash
    npx react-native run-android
    ```

## Architecture

- **State Management**: `zustand` (Player Store)
- **Navigation**: `react-navigation` (Bottom Tabs + Native Stack)
- **Audio**: `react-native-track-player`
- **Styling**: `StyleSheet` + `lucide-react-native` icons

## Building Release APK

To generate a signed APK for distribution:

1.  **Generate Keystore**:
    ```bash
    keytool -genkey -v -keystore my-upload-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
    ```
    Place the `my-upload-key.keystore` file under the `android/app` directory.

2.  **Configure Gradle Variables**:
    Edit `android/gradle.properties` and add:
    ```properties
    MYAPP_UPLOAD_STORE_FILE=my-upload-key.keystore
    MYAPP_UPLOAD_KEY_ALIAS=my-key-alias
    MYAPP_UPLOAD_STORE_PASSWORD=*****
    MYAPP_UPLOAD_KEY_PASSWORD=*****
    ```

3.  **Build APK**:
    ```bash
    cd android
    ./gradlew assembleRelease
    ```

4.  **Locate APK**:
    The generated APK will be at `android/app/build/outputs/apk/release/app-release.apk`.

## Music Provider

The app uses a `MusicApiClient` interface.
- **Current**: `MockMusicProvider` (Static data for testing).
- **Future**: Implement `JamendoMusicProvider` in `src/services/music/` to connect to real APIs.
