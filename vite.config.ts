import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [tailwindcss(), sveltekit()],
	server: {
		port: 5100, // Change this to your assigned port
		proxy: {
			'/api': {
				target: 'http://localhost:7100', // Change to your backend port
				changeOrigin: true
			}
		}
	}
});
