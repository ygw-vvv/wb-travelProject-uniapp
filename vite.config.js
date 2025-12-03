import { defineConfig } from "vite"
import uni from "@dcloudio/vite-plugin-uni";
import path from "path";
export default defineConfig({
	plugins: [
		uni()
	],
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './')
		}
	},
	server: {
		proxy: {
			'/api': {
				rewrite: path => path.replace(/^\/api/, ''),
				logLevel: 'debug',
				target: 'http://127.0.0.1:8888',
				changeOrigin: true
			}
		}
	}
})