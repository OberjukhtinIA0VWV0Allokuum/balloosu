import { writable } from 'svelte/store/runtime';

export const messagesStore = writable({
  messages: [],
  templates: [] // Up to 21, group only
});