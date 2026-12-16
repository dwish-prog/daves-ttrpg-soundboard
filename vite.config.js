import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
    base: '/daves-ttrpg-soundboard/',
    devtools: {
        // Remove this `apply` property to enable devtools for build as well
        apply: 'serve',
    },
    plugins: [react()],
});
