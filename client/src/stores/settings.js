import { writable } from 'svelte/store/runtime';

const defaultSettings = {
  language: 'ru',
  theme: 'light',
  useYandexDisk: true
};

export const settingsStore = writable({
  ...defaultSettings,
  ...JSON.parse(localStorage.getItem('settings')) || {}
});

settingsStore.subscribe((value) => {
  localStorage.setItem('settings', JSON.stringify(value));
  // Apply theme
  document.documentElement.className = `theme-${value.theme}`;
  // Load language, etc.
});