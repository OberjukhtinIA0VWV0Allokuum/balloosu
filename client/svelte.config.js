
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import adapter from '@sveltejs/adapter-auto';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  // Используем препроцессор от Vite или настраиваем свой
  preprocess: vitePreprocess(),
  
  kit: {
    adapter: adapter({
      // Базовая конфигурация Webpack
      webpack: (config, { dev }) => {
        // Кастомизация конфигурации Webpack
        if (dev) {
          config.mode = 'development';
          config.devtool = 'eval-source-map';
        } else {
          config.mode = 'production';
          config.devtool = 'source-map';
        }
        
        // Добавить свои правила загрузки
        config.module.rules.push(
          {
            test: /\.(png|jpe?g|gif|svg|webp)$/i,
            type: 'asset/resource',
            generator: {
              filename: 'assets/images/[name][ext]'
            }
          },
          {
            test: /\.(woff|woff2|eot|ttf|otf)$/i,
            type: 'asset/resource',
            generator: {
              filename: 'assets/fonts/[name][ext]'
            }
          }
        );
        
        return config;
      }
    }),
    
    // Пути (опционально)
    paths: {
      base: process.env.NODE_ENV === 'production' ? '' : ''
    },
    
    // Алиасы (опционально)
    alias: {
      '$lib': './src/lib',
      '$components': './src/components'
    }
  }
};

export default config;