import { defineConfig } from 'mobilewright';

export default defineConfig({
  testDir: './mobile-tests',
  platform: 'android',
  bundleId: 'io.appium.android.apis',
  installApps: './apps/ApiDemos-debug.apk',
  deviceId: 'Pixel',
  reporter: [['html', { open: 'never' }]],
});