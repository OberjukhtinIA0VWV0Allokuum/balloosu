<script>
    import { onMount } from 'svelte';
    import { chatsStore } from '../stores/chats.js';
    import { authStore } from '../stores/auth.js';
    import { settingsStore } from '../stores/settings.js';
    import UnderDevelopment from '../components/UnderDevelopment.svelte';
    import ChatList from '../components/ChatList.svelte';
    import ChatWindow from '../components/ChatWindow.svelte';
  
    // Импорт языков по ТЗ/Part 2
    import ru from '../languages/ru.json';
    import be from '../languages/be.json';
    import hi from '../languages/hi.json';
    import zh from '../languages/zh.json';
  
    const languages = { ru, be, hi, zh };
    $: lang = languages[$settingsStore.language] || ru; // Дефолт RU
  
    let activeTab = 'personal';
    // Табы по ТЗ: оригинальные + новые из дополнения
    let tabs = [
      { id: 'favorite', labelKey: 'favorite', isNew: false },
      { id: 'personal', labelKey: 'personal', isNew: false },
      { id: 'groups', labelKey: 'groups', isNew: false },
      { id: 'communities', labelKey: 'communities', isNew: true }, // Новые с *
      { id: 'corporate', labelKey: 'corporate', isNew: false },
      { id: 'family', labelKey: 'family', isNew: false },
      { id: 'blacklist', labelKey: 'blacklist', isNew: false },
      { id: 'support', labelKey: 'support', isNew: false },
      { id: 'bots', labelKey: 'bots', isNew: false },
      { id: 'apps', labelKey: 'apps', isNew: true }, // Новые
      { id: 'market', labelKey: 'market', isNew: true } // Новые
    ];
  
    onMount(async () => {
      const response = await fetch('/api/chat', {
        headers: { Authorization: `Bearer ${$authStore.token}` }
      });
      const data = await response.json();
      $chatsStore.chats = data.chats;
    });
  </script>
  
  <div class="chats-page">
    <!-- Большая кнопка "Мой Балунишка" — новая из дополнения, на RU со * -->
    <button class="special-tab" on:click={() => activeTab = 'balunishka'} title="на этапе реализации">
      Мой Балунишка*
    </button>
  
    <!-- Табы: названия на языке, новые со *, tooltip -->
    <div class="tabs-row">
      {#each tabs as tab}
        <button 
          class:selected={activeTab === tab.id} 
          on:click={() => activeTab = tab.id}
          title={tab.isNew ? 'на этапе реализации' : ''}
        >
          {lang[tab.labelKey] || tab.id.charAt(0).toUpperCase() + tab.id.slice(1)}{tab.isNew ? '*' : ''}
        </button>
      {/each}
    </div>
  
    <!-- Контент -->
    <div class="tab-content fade">
      {#if activeTab === 'balunishka'}
        <UnderDevelopment
          title="Мой Балунишка"
          description="Ваш личный AI-помощник внутри BALLOO. Будет помнить всё о вас, помогать в чатах, давать советы и выполнять задачи."
          preamble="чтобы Балунишка появился быстрее — поддержите проект!"
          linkText="Поддержите нас!"
          linkUrl="/donate" />
  
      {:else if activeTab === 'communities'}
        <UnderDevelopment
          title="Сообщества"
          description="Крупные тематические сообщества, каналы, публичные страницы, подписки, модерация, события, голосования и многое другое — уже в работе!"
          preamble="чтобы ускорить появление сообществ в BALLOO"
          linkText="Поддержите нас!"
          linkUrl="/donate" />
  
      {:else if activeTab === 'apps'}
        <UnderDevelopment
          title="Приложения и расширения"
          description="Боты, мини-приложения, интеграции с другими сервисами, AI-инструменты — всё будет здесь."
          preamble="чтобы ускорить появление расширений в BALLOO"
          linkText="Поддержите нас!"
          linkUrl="/donate" />
  
      {:else if activeTab === 'market'}
        <UnderDevelopment
          title="Рынок"
          description="Маркетплейс для продажи цифровых товаров, мерча, услуг прямо внутри мессенджера."
          preamble="чтобы ускорить появление маркетплейса в BALLOO"
          linkText="Поддержите нас!"
          linkUrl="/donate" />
  
      {:else}
        {#if $chatsStore.currentChat}
          <ChatWindow />
        {:else}
          <ChatList selectedTab={activeTab} />
        {/if}
      {/if}
    </div>
  </div>
  
  <style>
    /* Дизайн по ТЗ: rectangular, shadows, gradients, no rounds, animations */
    .chats-page { display: flex; flex-direction: column; height: 100vh; background: var(--bg-color); }
    .special-tab {
      margin: 20px;
      height: 80px;
      background: linear-gradient(to right, #ff8c00, #ff6b6b);
      color: white;
      border: none;
      font-size: 24px;
      font-weight: bold;
      box-shadow: 0 8px 20px rgba(0,0,0,0.2);
      cursor: pointer;
    }
    .tabs-row {
      display: flex;
      overflow-x: auto;
      background: var(--panel-color);
      box-shadow: 0 4px 8px rgba(0,0,0,0.2);
    }
    .tabs-row button {
      padding: 12px 20px;
      background: var(--panel-color);
      color: var(--text-color);
      border: none;
      margin: 0 4px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      cursor: pointer;
    }
    .tabs-row button.selected { background: #007bff; color: white; }
    .tab-content { flex: 1; overflow-y: auto; padding: 20px; animation: fade 0.5s; }
    @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  </style>