
// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
// import { tanstackRouter } from '@tanstack/router-plugin/vite';

// export default defineConfig({
//     plugins: [
//         tanstackRouter({
//             target: 'react',
//             autoCodeSplitting: true,
//         }),
//         react(),
//     ],
// });


// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

export default defineConfig({
    plugins: [
        tanstackRouter({
            target: 'react',
            // You can omit routeFiles/outputFile in latest version
        }),
        react(),
    ],
})
