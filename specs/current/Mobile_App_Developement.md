### Step 5: Mobile App Development (Android/Capacitor) Specialist

**Metadata:**
- subtask_id: mobile_wrapper
- title: Mobile Conversion Strategy (Capacitor)
- expertise: Mobile App Development (Android/Capacitor)
- complexity: medium
- output_format: Capacitor Configuration & Mobile Build Pipeline

**Content (7,531 characters):**

```

This document outlines the comprehensive **Mobile Conversion Strategy** for the Passy AI Baby Shower Planning Ecosystem. As the Specialized Worker for Mobile Development, I have engineered a high-performance Capacitor-based wrapper strategy that transforms the Next.js web application into a native-quality Android experience for the Google Play Store.

---

# Capacitor Configuration & Mobile Build Pipeline: Passy AI

## 1. Core Capacitor Configuration

To ensure seamless integration between the Next.js App Router and the Android native layer, the `capacitor.config.ts` must be configured to handle the static export and provide a unique app identity.

### `capacitor.config.ts`

```typescript
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'ai.passy.planner',
  appName: 'Passy',
  webDir: 'out', // Matches Next.js 'output: export' directory
  bundledWebRuntime: false,
  server: {
    // Allows for clear-text traffic if testing on local network
    androidScheme: 'https',
    allowNavigation: ['passy.ai', '*.supabase.co']
  },
  plugins: {
    PushNotifications: {
      presentationOptions: ["badge", "sound", "alert"],
    },
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: "#120c1c", // Passy Core Background
      androidScaleType: "CENTER_CROP",
      showSpinner: false,
    },
    DeepLinks: {
      // Configuration for App Links
    }
  },
  android: {
    buildOptions: {
      releaseType: 'bundle', // Optimized for Google Play (.aab)
    }
  }
};

export default config;
```

### Next.js Integration Requirements

To support Capacitor, the `next.config.mjs` must be adjusted for Static Site Generation (SSG), as Capacitor cannot run a Node.js server internally.

* **Action:** Set `output: 'export'` in `next.config.mjs`.
* **Action:** Disable `next/image` optimization or use a custom loader (e.g., Cloudinary/Supabase) since the default Next.js Image Optimization requires a running server.

---

## 2. Android Project Setup & Visual Identity

The "Glassmorphism Dark Mode" must extend to the OS level to ensure a premium onboarding experience.

### 2.1 Asset Generation (Icons & Splash)

We utilize `@capacitor/assets` to generate all required Android densities from a single source.

* **Icon:** A high-resolution (1024x1024) logo featuring the "Glowing Lavender" Passy orb on a `#120c1c` background.
* **Splash Screen:** A branded splash screen using the "Frosted Glass" logo centered on the dark charcoal background.

**Execution Command:**

```bash
npx @capacitor/assets generate --android
```

### 2.2 Android Manifest & Permissions

To support the **Memory Gallery** and **Vendor Communication** modules, the following permissions are injected into `AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.CAMERA" />
```

---

## 3. Deep Linking Strategy (Invitations & Referrals)

Deep linking is critical for the **Guest Manager** (invitation links) and the **Waitlist Strategy** (referral links).

### 3.1 Android App Links Configuration

Passy will utilize **Android App Links** (verified links) to ensure that `https://passy.ai/invite/...` opens the app directly instead of the browser.

* **Asset Links:** Host `/.well-known/assetlinks.json` on the Next.js production domain.
* **Intent Filter:** Added to `AndroidManifest.xml`:

```xml
<intent-filter android:autoVerify="true">
    <action android:name="android.intent.action.VIEW" />
    <category android:name="android.intent.category.DEFAULT" />
    <category android:name="android.intent.category.BROWSABLE" />
    <data android:scheme="https" android:host="passy.ai" />
</intent-filter>
```

### 3.2 Routing Logic in Next.js

Using the `@capacitor/app` plugin, we listen for URL opens within the `layout.tsx` of the App Router:

```typescript
import { App, URLOpenListenerEvent } from '@capacitor/app';
import { useRouter } from 'next/navigation';

// Inside a useEffect in the root layout
App.addListener('appUrlOpen', (event: URLOpenListenerEvent) => {
    const slug = event.url.split(".ai").pop();
    if (slug) {
        router.push(slug); // Navigate to /invite/[id] or /referral/[id]
    }
});
```

---

## 4. Push Notification Implementation

Push notifications will alert users of **AI Mood Board completion**, **RSVP updates**, and **Budget Alerts**.

### 4.1 Infrastructure

* **Provider:** Firebase Cloud Messaging (FCM).
* **Trigger:** Supabase Edge Functions. When a row is inserted into `notifications` table (via DB Trigger), the Edge Function sends a POST request to FCM.

### 4.2 Client-Side Registration

```typescript
import { PushNotifications } from '@capacitor/push-notifications';

const registerPush = async () => {
  let perm = await PushNotifications.checkPermissions();
  if (perm.receive === 'prompt') {
    perm = await PushNotifications.requestPermissions();
  }
  if (perm.receive === 'granted') {
    await PushNotifications.register();
  }
};

PushNotifications.addListener('registration', (token) => {
  // Save token to Supabase 'profiles' table for targeted notifications
  supabase.from('profiles').update({ fcm_token: token.value }).eq('id', user.id);
});
```

---

## 5. Mobile Build Pipeline (CI/CD)

To maintain "Quality Delivery," the build process is automated via GitHub Actions to produce a signed Android App Bundle (.aab).

### Pipeline Stages

1. **Web Build:** `npm run build` (generates the `/out` directory).
2. **Capacitor Sync:** `npx cap sync android` (copies web assets to the Android project).
3. **Android Lint & Test:** Gradle-based checks for native code integrity.
4. **Signing:** Uses `r0adkll/sign-android-release` action with the Passy Keystore.
5. **Distribution:** Uploads to the Google Play Console (Internal Testing track).

### Example Workflow Snippet (`.github/workflows/android.yml`)

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Install Dependencies
        run: npm install
      - name: Next.js Export
        run: npm run build
      - name: Sync Capacitor
        run: npx cap sync android
      - name: Build Android Bundle
        run: cd android && ./gradlew bundleRelease
      - name: Sign App Bundle
        uses: r0adkll/sign-android-release@v1
        with:
          releaseDirectory: android/app/build/outputs/bundle/release
          signingKeyBase64: ${{ secrets.ANDROID_KEYSTORE }}
          alias: ${{ secrets.ANDROID_ALIAS }}
          keyStorePassword: ${{ secrets.ANDROID_KEYSTORE_PASS }}
```

---

## 6. Performance Optimization for Glassmorphism

Mobile GPUs (especially on mid-range Android devices) can struggle with heavy `backdrop-blur`.

* **Strategy:** Implement a CSS media query check. If the device is detected as mobile via Capacitor's `Device` plugin, we reduce `backdrop-blur` from `2xl` to `md` and increase the opacity of the `bg-white/5` to `bg-white/15` to maintain the aesthetic without the performance hit.
* **Hardware Acceleration:** Ensure `will-change: transform` is applied to the floating Lavender and Rose orbs to move them to the GPU thread.

This strategy ensures that **Passy** is not just a wrapped website, but a deeply integrated, high-performance Android application ready for the Google Play Store.

```