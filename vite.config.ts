import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Base path configured for GitHub Pages repository: kinematics-of-machines
export default defineConfig({
  plugins: [react()],
  base: '/kinematics-of-machines/',
  test: {
    environment: 'node',
    include: ['src/tests/**/*.test.ts'],
  },
});
