import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.ultimatelife.simulator',
  appName: 'Ultimate Life Simulator',
  webDir: 'dist',
  bundledWebRuntime: false,
  server: {
    androidScheme: 'https',
  },
  android: {
    backgroundColor: '#090b10',
    allowMixedContent: false,
  },
};

export default config;
