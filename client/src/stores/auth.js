import { writable } from 'svelte/store/runtime';

export const authStore = writable({
  user: null,
  token: localStorage.getItem('token') || null,
  profiles: []
});

authStore.subscribe((value) => {
  if (value.token) {
    localStorage.setItem('token', value.token);
  } else {
    localStorage.removeItem('token');
  }
});