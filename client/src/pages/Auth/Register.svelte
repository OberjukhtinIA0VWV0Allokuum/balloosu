<script>
  import { createEventDispatcher } from 'svelte';
  import { authStore } from '../../stores/auth.js';

  const dispatch = createEventDispatcher();

  let email = '';
  let password = '';
  let fio = '';
  let birthDate = '';
  let avatar = null;
  let inviteCode = new URLSearchParams(window.location.search).get('invite') || '';
  let error = '';

  function handleAvatar(e) {
    avatar = e.target.files[0];
  }

  async function register() {
    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);
    formData.append('fio', fio);
    formData.append('birthDate', birthDate);
    if (avatar) formData.append('avatar', avatar);
    if (inviteCode) formData.append('inviteCode', inviteCode);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        body: formData
      });
      const data = await response.json();
      if (data.token) {
        authStore.update(store => ({ ...store, token: data.token, user: data.user }));
        if (inviteCode) {
          await fetch('/api/invites/join', {
            method: 'POST',
            headers: { Authorization: `Bearer ${data.token}` },
            body: JSON.stringify({ code: inviteCode })
          });
        }
        dispatch('route', { detail: 'chats' });
      } else {
        error = data.message;
      }
    } catch (err) {
      error = 'Error registering';
    }
  }

  function yandexRegister() {
    window.location.href = 'https://oauth.yandex.com/authorize?client_id=YOUR_CLIENT_ID&response_type=code';
  }
</script>

<div class="register-form">
  <h1>Register</h1>
  <input type="email" bind:value={email} placeholder="Email" />
  <input type="password" bind:value={password} placeholder="Password" />
  <input type="text" bind:value={fio} placeholder="FIO" />
  <input type="date" bind:value={birthDate} />
  <input type="file" on:change={handleAvatar} accept="image/*" />
  {#if inviteCode}<p>Using invite code: {inviteCode}</p>{/if}
  <button on:click={register}>Register</button>
  <button on:click={yandexRegister}>Register with Yandex.ID</button>
  <button class="link-btn" on:click={() => dispatch('route', { detail: 'login' })}>Login</button>
  {#if error}<p class="error">{error}</p>{/if}
</div>

<style>
  .link-btn { background: none; border: none; color: var(--button-color); cursor: pointer; text-decoration: underline; }
</style>