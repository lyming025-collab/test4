import {defineConfig} from 'vite';
// Absolute site URL for og:image. Set VITE_SITE_URL on Vercel (e.g. https://your-name.vercel.app).
const site=(process.env.VITE_SITE_URL||(process.env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL:'')).replace(/\/$/,'');
export default defineConfig({plugins:[{name:'site-url',transformIndexHtml:h=>h.replaceAll('__SITE_URL__',site)}],build:{chunkSizeWarningLimit:900}});
