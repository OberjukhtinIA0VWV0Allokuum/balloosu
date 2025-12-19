<script>
  import { fade } from 'svelte/transition'; // Фикс 'fade' not defined
  import { settingsStore } from '../stores/settings.js';

  let show = false;
</script>

{#if show}
  <div class="left-menu" transition:fade>
    <select bind:value={$settingsStore.language}>
      <option value="ru">RU</option>
      <option value="be">BE</option>
      <option value="hi">HI</option>
      <option value="zh">ZH</option>
    </select>
    <select bind:value={$settingsStore.theme}>
      <option value="dark">Dark</option>
      <option value="light">Light</option>
      <option value="forest">Forest</option>
      <option value="sea">Sea</option>
    </select>
    <button on:click={() => {
      const event = new CustomEvent('route', { detail: 'change-profile' });
      window.dispatchEvent(event);
    }} on:keydown={(e) => e.key === 'Enter' && window.dispatchEvent(new CustomEvent('route', { detail: 'change-profile' }))}>Change Profile</button>
    <button on:click={() => {
      const event = new CustomEvent('route', { detail: 'rules' });
      window.dispatchEvent(event);
    }} on:keydown={(e) => e.key === 'Enter' && window.dispatchEvent(new CustomEvent('route', { detail: 'rules' }))}>Rules</button>
  </div>
{/if}

<style>
  .left-menu { position: fixed; left: 0; top: 60px; width: 200px; background: var(--panel-color); box-shadow: 4px 0 8px rgba(0,0,0,0.1); padding: 10px; }
</style>