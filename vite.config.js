import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
    plugins: [react()],
    build: {
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('echarts') || id.includes('zrender')) {
                        return 'vendor-echarts';
                    }
                    if (id.includes('react-router-dom') || id.includes('react-dom') || id.includes('react')) {
                        return 'vendor-react';
                    }
                    if (id.includes('node_modules')) {
                        return 'vendor-core';
                    }
                },
            },
        },
    },
    server: {
        host: '0.0.0.0',
        port: 5173,
    },
});
