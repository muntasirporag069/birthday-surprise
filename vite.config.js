import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
//
// IMPORTANT — GitHub Pages:
// If you deploy to https://USERNAME.github.io/REPOSITORY/, `base` must be
// set to "/REPOSITORY/" (with the leading and trailing slash). Change the
// value below to match the exact name of your GitHub repository.
//
// If you deploy to a custom domain, or to https://USERNAME.github.io/
// (a repo literally named USERNAME.github.io), set base to "/" instead.
export default defineConfig({
  plugins: [react()],
  base: '/birthday-surprise/',
})
