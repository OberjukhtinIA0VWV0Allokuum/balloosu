<script>
  import { chatsStore } from '../stores/chats.js';
  import { authStore } from '../stores/auth.js';
  import { onMount } from 'svelte';

  let searchQuery = '';
  let newChatUsers = [];
  let selectedTab = 'personal';

  async function fetchChats() {
    const response = await fetch('/api/chat', {
      headers: { Authorization: `Bearer ${$authStore.token}` }
    });
    const data = await response.json();
    chatsStore.update(store => ({ ...store, chats: data.chats }));
  }

  async function searchUsers() {
    if (searchQuery) {
      const response = await fetch(`/api/chat/search?query=${searchQuery}`, {
        headers: { Authorization: `Bearer ${$authStore.token}` }
      });
      newChatUsers = await response.json();
    }
  }

  async function createChat(userIds, type = 'p2p') {
    const response = await fetch('/api/chat/create', {
      method: 'POST',
      headers: { Authorization: `Bearer ${$authStore.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ userIds, type })
    });
    if (response.ok) {
      fetchChats();
    }
  }

  function openChat(chat) {
    chatsStore.update(store => ({ ...store, currentChat: chat }));
    goto(`/chat/${chat.id}`);
  }

  onMount(fetchChats);
</script>

<div class="chat-list">
  <div class="tabs">
    {#each $chatsStore.tabs as tab}
      <button class:selected={selectedTab === tab} on:click={() => selectedTab = tab}>{tab}</button>
    {/each}
  </div>
  <input type="text" bind:value={searchQuery} on:input={searchUsers} placeholder="Search users to create chat" />
  {#if newChatUsers.length}
    <div class="search-results">
      {#each newChatUsers as user}
        <button on:click={() => createChat([user.id])}>{user.fio}</button>
      {/each}
    </div>
  {/if}
  {#each $chatsStore.chats.filter(c => c.tab === selectedTab) as chat}
    <div class="chat-preview" on:click={() => openChat(chat)}>
      <p>{chat.title}</p>
      <p>Last: {chat.lastMessage?.text || ''} at {chat.lastMessage?.time}</p>
    </div>
  {/each}
</div>

<style>
  .chat-list {
    padding: 60px 10px 0;
    background: var(--bg-color);
  }
  .tabs {
    display: flex;
    overflow-x: auto;
  }
  .chat-preview {
    padding: 10px;
    background: var(--panel-color);
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    margin: 10px 0;
    cursor: pointer;
  }
</style>