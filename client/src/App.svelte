<script>
  import { onMount } from 'svelte';
  import { authStore } from './stores/auth.js';
  import { settingsStore } from './stores/settings.js';
  import { socketStore } from './stores/socket.js';
  import io from 'socket.io-client';

  // Импорт всех страниц по ТЗ/чатам
  import Login from './pages/Auth/Login.svelte';
  import Register from './pages/Auth/Register.svelte';
  import ProfileSettings from './pages/Profile/ProfileSettings.svelte';
  import ChangeProfile from './pages/Profile/ChangeProfile.svelte';
  import AddProfile from './pages/Profile/AddProfile.svelte';
  import AppSettings from './pages/Settings/AppSettings.svelte';
  import Admin from './pages/Admin.svelte';
  import MyInvites from './pages/MyInvites.svelte';
  import Features from './pages/Features.svelte';
  import Donate from './pages/Donate.svelte';
  import Support from './pages/Support.svelte';
  import Offline from './pages/Offline.svelte';
  //import Rules from './pages/Rules.svelte';
  import Privacy from './pages/Privacy.svelte';
  import Guide from './pages/Guide.svelte';
  import SupportUs from './pages/SupportUs.svelte';
  import Agreement from './pages/Agreement.svelte';
  import Consent from './pages/Consent.svelte';
  import Nda from './pages/Nda.svelte';
  import Downloads from './pages/Downloads.svelte';
  import Page404 from './pages/404.svelte';
  import Page500 from './pages/500.svelte';

  // Новые из дополнений
  import Chats from './pages/Chats.svelte'; // На основе MainTabs, с табами/чатами

  // Компоненты
  import Header from './components/Header.svelte';
  import LeftMenu from './components/LeftMenu.svelte';
  import RightMenu from './components/RightMenu.svelte';
  import Tutorial from './components/Tutorial.svelte';

  let isOnline = navigator.onLine;
  let showTutorial = localStorage.getItem('tutorialShown') !== 'true';
  let currentPage = $authStore.token ? 'chats' : 'login'; // Дефолт — чаты, если авторизован

  let showLeftMenu = false;
  let showRightMenu = false;

  onMount(() => {
    
    // Socket init
    if (!$authStore.token) currentPage = 'login';
    socketStore.set(io('http://localhost:3000'));
    window.addEventListener('route', (e) => currentPage = e.detail);
    // Online/offline
    window.addEventListener('online', () => isOnline = true);
    window.addEventListener('offline', () => isOnline = false);
    window.addEventListener('route', (e) => {
      currentPage = e.detail;
    });

    // PWA prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      window.deferredPrompt = e;
    });

    // Apply theme
    document.documentElement.className = `theme-${$settingsStore.theme}`;

    // Redirect if no token for protected pages
    authStore.subscribe((store) => {
      if (!store.token && !['login', 'register','nda', 'offline', 'tutorial'].includes(currentPage)) {
        currentPage = 'login';
      }
    });
  });

  function handleRoute(page) {
    // Проверка прав
    if (page === 'admin' && $authStore.user?.id !== 'admin_id_001') {
      currentPage = '404'; // Или alert
      return;
    }
    if (!['login', 'register', 'offline', 'tutorial'].includes(page) && !$authStore.token) {
      currentPage = 'login';
      return;
    }
    currentPage = page;
  }

  function toggleLeft() { showLeftMenu = !showLeftMenu; }
  function toggleRight() { showRightMenu = !showRightMenu; }
</script>

<main class="app-main">
  {#if !isOnline}
    <Offline />
  {:else if showTutorial}
    <Tutorial on:close={() => { showTutorial = false; localStorage.setItem('tutorialShown', 'true'); }} />
  {:else}
    <Header on:toggleLeft={toggleLeft} on:toggleRight={toggleRight} title={currentPage.toUpperCase()} />

    {#if showLeftMenu}
      <LeftMenu />
    {/if}
    {#if showRightMenu}
      <RightMenu on:route={handleRoute} /> <!-- Добавьте on:route для меню-кнопок -->
    {/if}

    <!-- Подключение всех страниц с conditionals -->
    {#if currentPage === 'login'}
      <Login on:register={() => handleRoute('register')} />
    {:else if currentPage === 'register'}
      <Register on:login={() => handleRoute('login')} />
    {:else if currentPage === 'profile-settings'}
      <ProfileSettings />
    {:else if currentPage === 'change-profile'}
      <ChangeProfile />
    {:else if currentPage === 'add-profile'}
      <AddProfile />
    {:else if currentPage === 'app-settings'}
      <AppSettings />
    {:else if currentPage === 'admin'}
      <Admin />
    {:else if currentPage === 'my-invites'}
      <MyInvites />
    {:else if currentPage === 'features'}
      <Features />
    {:else if currentPage === 'donate'}
      <Donate />
    {:else if currentPage === 'support'}
      <Support />
    <!--{:else if currentPage === 'rules'}
      <Rules /> -->
    {:else if currentPage === 'privacy'}
      <Privacy />
    {:else if currentPage === 'guide'}
      <Guide />
    {:else if currentPage === 'support-us'}
      <SupportUs />
    {:else if currentPage === 'agreement'}
      <Agreement />
    {:else if currentPage === 'consent'}
      <Consent />
    {:else if currentPage === 'nda'}
      <Nda />
    {:else if currentPage === 'downloads'}
      <Downloads />
    {:else if currentPage === '404'}
      <Page404 />
    {:else if currentPage === '500'}
      <Page500 />
    {:else} <!-- Дефолт — чаты -->
      <Chats />
    {/if}
  {/if}
</main> 
  <style>
    @import './global.css';
  </style>