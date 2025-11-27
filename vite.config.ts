import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'featureA',
      filename: 'remoteEntry.js',
      exposes: {
        './App': './src/components/message.tsx', // Exposing App as HomePage
        './Button': './src/components/Button.tsx',
        './HomePage': './src/App.tsx',
        './FullApp': './src/main.tsx'
      },
      shared: {
        'react': {
          singleton: true,
          strictVersion: false,
          requiredVersion: false
        } as any,
        'react-dom': {
          singleton: true,
          strictVersion: false,
          requiredVersion: false
        } as any
      }
    })
  ],
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false
  },
  server: {
    port: 5001,
    strictPort: true,
    cors: true
  },
  preview: {
    host: '127.0.0.1',
    port: 5005,
    strictPort: true,
    cors: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },
})