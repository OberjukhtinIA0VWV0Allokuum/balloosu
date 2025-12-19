module.exports = {
  apps: [
    {
      name: 'nest-app',  // Имя приложения
      script: './server/dist/main.js',  // Путь к built файлу
      instances: 'max',  // Кластер: max = все CPU cores
      exec_mode: 'cluster',  // Режим кластера для scale
      watch: false,  // Не мониторить файлы (для prod)
      autorestart: true,  // Автоперезапуск при краше
      max_memory_restart: '1G',  // Restart если >1GB RAM
      env: {
        JWT_SECRET:'387bed4d64574869b422c431cf8491d4',
        YANDEX_CLIENT_ID:'ccee3f45f25f4e5d8193ce26124822dc',
        YANDEX_CLIENT_SECRET:'387bed4d64574869b422c431cf8491d4',
        PORT:3000
      }
    }
  ]
};