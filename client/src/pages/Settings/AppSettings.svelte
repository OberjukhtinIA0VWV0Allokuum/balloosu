<script>
    import { settingsStore } from '../../stores/settings.js';
    import { onMount } from 'svelte';
  
    let languages = ['ru', 'be', 'hi', 'zh'];
    let themes = ['dark', 'light', 'forest', 'sea'];
    let version = '1.0.0';
    let deferredPrompt;
  
    onMount(() => {
      deferredPrompt = window.deferredPrompt;
    });
  
    async function installPWA() {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          console.log('PWA installed');
        }
        deferredPrompt = null;
      }
    }
  
    function showTutorial() {
      // Redirect or show modal
      window.location.href = '/tutorial';
    }
  </script>
  
  <div class="app-settings">
    <h1>App Settings</h1>
    <select bind:value={$settingsStore.language}>
      {#each languages as lang}
        <option value={lang}>{lang.toUpperCase()}</option>
      {/each}
    </select>
    <select bind:value={$settingsStore.theme}>
      {#each themes as theme}
        <option value={theme}>{theme.charAt(0).toUpperCase() + theme.slice(1)}</option>
      {/each}
    </select>
    <button on:click={installPWA}>Install PWA / Add to Home</button>
    <p>Version: {version}</p>
    <button on:click={showTutorial}>Tutorial</button>
  </div>
  
  <style>
    .app-settings {
      padding: 20px;
      background: var(--panel-color);
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }
  </style>