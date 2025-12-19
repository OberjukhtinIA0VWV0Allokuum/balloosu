import App from './App.svelte';

const app = new App({
  target: document.body
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').then(() => {
    console.log('Service Worker registered');
  }).catch(err => {
    console.error('Service Worker registration failed:', err);
  });
}

// Install prompt for PWA
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  window.deferredPrompt = e;
});

export default app;