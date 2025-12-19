<script>
    // Moderation chat with agent, page for all
    import ChatWindow from '../components/ChatWindow.svelte';
  
    let supportChatId = 'support_chat_id'; // Fetched or created
  </script>
  
  <div class="support">
    <h1>Support</h1>
    <ChatWindow chatId={supportChatId} />
  </div>