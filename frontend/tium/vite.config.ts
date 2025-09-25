import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { VitePWA } from 'vite-plugin-pwa';
import removeConsole from 'vite-plugin-remove-console';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');

  // 환경변수가 없으면 기본값 사용
  const serverUrl = env.VITE_SERVER_URL || 'http://localhost:8088';

  return {
    plugins: [
      react(),
      mode === 'production' && removeConsole(),
      VitePWA({
        registerType: 'autoUpdate',
        manifest: false,
        includeAssets: [
          'favicon.ico',
          'apple-touch-icon.png',
          'masked-icon.svg',
          'assets/GmarketSans*.ttf',
          'assets/GmarketSans*.woff',
          'assets/GmarketSans*.woff2',
        ],
      }),
    ],
    server: {
      proxy: {
        // 프론트에서 '/api/...'로 호출하면 환경변수에 설정된 서버로 전달
        '/api': {
          target: serverUrl,
          changeOrigin: true,
          secure: false,
        },
      },
    },
  };
});
