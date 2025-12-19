<script>
    import { chatsStore } from '../stores/chats.js';
    import { messagesStore } from '../stores/messages.js';
    import { socketStore } from '../stores/socket.js';
    import { authStore } from '../stores/auth.js';
    import { onMount, onDestroy } from 'svelte';
    import Message from './Message.svelte';
    import Call from './Call.svelte';
    import Invitation from './Invitation.svelte'; // For group invite
  
    let text = '';
    let attachmentType = null;
    let templates = $messagesStore.templates; // Group only, up to 21
  
    let chat = $chatsStore.currentChat;
  
    async function fetchMessages() {
      const response = await fetch(`/api/chat/${chat.id}/messages`);
      const data = await response.json();
      messagesStore.update(store => ({ ...store, messages: data.messages }));
    }
  
    function sendMessage() {
      if (text || attachmentType) {
        $socketStore.emit('message', { chatId: chat.id, text, attachment: attachmentType ? { type: attachmentType } : null });
        text = '';
        attachmentType = null;
      }
    }
  
    onMount(() => {
      fetchMessages();
      $socketStore.on('message', (msg) => {
        messagesStore.update(store => ({ ...store, messages: [...store.messages, msg] }));
      });
      if (chat.type === 'group') {
        // Fetch templates
        templates = []; // API call
      }
    });
  
    onDestroy(() => {
      $socketStore.off('message');
    });
  </script>
  
  <div class="chat-window">
    <div class="messages">
      {#each $messagesStore.messages as msg}
        <Message {msg} />
      {/each}
    </div>
    <div class="input">
      <input bind:value={text} placeholder="Type message" />
      <select bind:value={attachmentType}>
        <option value={null}>No attachment</option>
        <option value="photo">Photo</option>
        <option value="document">Document</option>
        <option value="audio">Audio</option>
        <option value="poll">Poll</option>
        <option value="list">List</option>
        <option value="personalia">Personalia</option>
        <option value="file">File</option>
      </select>
      {#if chat.type === 'group'}
        <select on:change={(e) => text = e.target.value}>
          <option>Template</option>
          {#each templates as tpl}
            <option>{tpl.text}</option>
          {/each}
        </select>
      {/if}
      <button on:click={sendMessage}>Send</button>
    </div>
    <Call chatId={chat.id} />
    {#if chat.owner === $authStore.user.id}
      <Invitation chatId={chat.id} /> <!-- Button in header for invite -->
    {/if}
  </div>
  
  <style>
    .chat-window {
      padding: 60px 10px 50px;
      display: flex;
      flex-direction: column;
      height: 100vh;
    }
    .messages {
      flex: 1;
      overflow-y: auto;
    }
    .input {
      display: flex;
      position: fixed;
      bottom: 0;
      width: 100%;
      padding: 10px;
      background: var(--panel-color);
    }
  </style>