import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({plugins:[react()],build:{target:['es2019','safari14','chrome90','firefox90','edge90']}});
