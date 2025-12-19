<script>
    export let msg;
    import ImageAttachment from './attachments/ImageAttachment.svelte';
    import DocumentAttachment from './attachments/DocumentAttachment.svelte';
    import AudioAttachment from './attachments/AudioAttachment.svelte';
    import PollAttachment from './attachments/PollAttachment.svelte';
    import ListAttachment from './attachments/ListAttachment.svelte';
    import PersonaliaAttachment from './attachments/PersonaliaAttachment.svelte';
    import FileAttachment from './attachments/FileAttachment.svelte';
    import { authStore } from '../stores/auth.js';
  </script>
  
  <div class="message" class:own={msg.sender === $authStore.user.id}>
    <p>{msg.text}</p>
    {#if msg.attachment}
      {#if msg.attachment.type === 'photo'}
        <ImageAttachment data={msg.attachment.data} />
      {:else if msg.attachment.type === 'document'}
        <DocumentAttachment data={msg.attachment.data} />
      {:else if msg.attachment.type === 'audio'}
        <AudioAttachment data={msg.attachment.data} />
      {:else if msg.attachment.type === 'poll'}
        <PollAttachment data={msg.attachment.data} messageId={msg.id} />
      {:else if msg.attachment.type === 'list'}
        <ListAttachment data={msg.attachment.data} messageId={msg.id} />
      {:else if msg.attachment.type === 'personalia'}
        <PersonaliaAttachment data={msg.attachment.data} messageId={msg.id} />
      {:else if msg.attachment.type === 'file'}
        <FileAttachment data={msg.attachment.data} />
      {/if}
    {/if}
    <span>{new Date(msg.time).toLocaleString()}</span>
  </div>
  
  <style>
    .message {
      padding: 10px;
      background: var(--panel-color);
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      margin: 5px;
    }
    .own {
      align-self: flex-end;
      background: #dcf8c6;
    }
  </style>