import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.app',
  appName: 'mobile',
  webDir: 'build',
  server: {
    url: 'http://10.250.240.158:3001',
    cleartext: true
  }
};

export default config;
