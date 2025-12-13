import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'jp.yamerulab.app',
  appName: 'YouTubeApp',
  webDir: 'public',
  server: {
    url: 'https://app.yamerulab.jp', // Production
    // url: 'http://localhost:3000', // Local Development
    // cleartext: true,
  },
  plugins: {
    GoogleAuth: {
      scopes: ['profile', 'email', 'https://www.googleapis.com/auth/youtube.readonly'],
      clientId: '789363607830-24m6974riimqqv0qe2srh9ktbf1r20en.apps.googleusercontent.com',
      forceCodeForRefreshToken: true,
    },
  },
};

export default config;
