import { writable } from 'svelte/store/runtime';

export const chatsStore = writable({
  chats: [],
  currentChat: null,
  tabs: ['favorite', 'personal', 'groups', 'communities', 'corporate', 'family', 'blacklist', 'support', 'bots']
});