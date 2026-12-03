import { defineConfig } from 'vite';
import commonjs from 'vite-plugin-commonjs';

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  // A base usa CommonJS para executar a lógica e os testes diretamente no Node.
  plugins: [{ ...commonjs(), apply: 'serve' }],
  build: {
    commonjsOptions: { include: [/node_modules/, /src\//] },
  },
});
