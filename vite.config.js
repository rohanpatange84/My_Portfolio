import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Automatically sets the correct base path for GitHub Pages project sites
// (e.g., https://<user>.github.io/<repo>/) while using '/' locally.
function resolveBasePath() {
  if (process.env.VITE_BASE_PATH) {
    return process.env.VITE_BASE_PATH;
  }
  const repo = process.env.GITHUB_REPOSITORY;
  if (repo) {
    const [owner, name] = repo.split('/');
    if (name && name.toLowerCase() === `${owner.toLowerCase()}.github.io`) {
      return '/';
    }
    if (name) {
      return `/${name}/`;
    }
  }
  return './';
}

export default defineConfig({
  plugins: [react()],
  base: resolveBasePath(),
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['framer-motion', 'gsap'],
          three: ['three'],
        },
      },
    },
  },
});
