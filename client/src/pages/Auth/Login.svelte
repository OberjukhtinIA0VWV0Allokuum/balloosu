<script>
  import { createEventDispatcher } from 'svelte';
  import { authStore } from '../../stores/auth.js';
  import { settingsStore } from '../../stores/settings.js';

  const dispatch = createEventDispatcher();

  let email = '';
  let password = '';
  let error = '';

  async function login() {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (data.token) {
        authStore.update(store => ({ ...store, token: data.token, user: data.user }));
        dispatch('route', { detail: 'chats' });
      } else {
        error = data.message;
      }
    } catch (err) {
      error = 'Error logging in';
    }
  }

  function yandexLogin() {
    window.location.href = 'https://oauth.yandex.com/authorize?client_id=YOUR_CLIENT_ID&response_type=code';
  }
</script>

<div class="login-form">
  <h1>{$settingsStore.language === 'ru' ? 'Вход' : 'Login'}</h1>
  <input type="email" bind:value={email} placeholder="Email" />
  <input type="password" bind:value={password} placeholder="Password" />
  <button on:click={login}>Login</button>
  <button on:click={yandexLogin}>Login with Yandex.ID</button>
  <button class="link-btn" on:click={() => dispatch('route', { detail: 'register' })}>Register</button>
  {#if error}<p class="error">{error}</p>{/if}
</div>

<style>
  .login-form { display: flex; flex-direction: column; align-items: center; background: var(--panel-color); box-shadow: 0 4px 8px rgba(0,0,0,0.1); padding: 20px; }
  input, button { margin: 10px 0; padding: 10px; width: 200px; }
  .link-btn { background: none; border: none; color: var(--button-color); cursor: pointer; text-decoration: underline; }
</style>