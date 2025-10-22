import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.app',
  appName: 'mobile',
  webDir: 'build',
  server: {
    url: 'http://10.236.236.8:3001',
    cleartext: true
  }
};

export default config;
