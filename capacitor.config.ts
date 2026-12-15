import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.maakly.app',
  appName: 'MAAKLY',
  webDir: '.',
  server: {
    androidScheme: 'https',
    url: 'https://maakly-real.onrender.com',
    cleartext: true
  },
  android: {
    allowMixedContent: true
  }
};

export default config;
