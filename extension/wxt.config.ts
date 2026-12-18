import { defineConfig } from 'wxt';
import angular from '@analogjs/vite-plugin-angular';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({manifest: {
    permissions: ['storage'],
    web_accessible_resources: [
      {
        
        resources: ['confirm-hook.js'],
        matches: ['*://*.kompege.ru/*'], // или <all_urls>
      },
    ],
  },
    vite: () => ({
        resolve: {
            mainFields: ['module'],  // ESM優先                                             
        },
        plugins: [
            angular({
                tsconfig: 'tsconfig.app.json',
                // Angular変換対象を限定（popup以外はプレーンTS）                             
                transformFilter: (_code: string, id: string) => {
                    return id.includes('/entrypoints/popup/') || id.includes('/src/lib/');
                },
            }),
            tailwindcss(),
        ],
    }),
});    