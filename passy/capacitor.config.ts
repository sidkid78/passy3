import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'ai.passy.planner',
  appName: 'Passy',
  webDir: 'out',
  server: {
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
      backgroundColor: "#120c1c",
      androidScaleType: "CENTER_CROP",
      showSpinner: false,
    }
  },
  android: {
    buildOptions: {
      releaseType: 'AAB'
    }
  }
};

export default config;
