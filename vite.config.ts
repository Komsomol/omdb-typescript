import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// https://vite.dev/config/
export default defineConfig({
	plugins: [vue()],
	server: {
		host: true, // Listen on all addresses, including LAN and public addresses
		port: 5173,
		strictPort: true, // If port is already in use, exit instead of trying another one
	},
});
