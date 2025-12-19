<script>
  import { authStore } from '../stores/auth.js';

  let show = false;

  function logout() {
    authStore.update(() => ({ user: null, token: null }));
    const event = new CustomEvent('route', { detail: 'login' });
    window.dispatchEvent(event);
  }
</script>

{#if show}
  <div class="right-menu fade">
    <button on:click={() => {
      const event = new CustomEvent('route', { detail: 'profile' });
      window.dispatchEvent(event);
    }} on:keydown={(e) => e.key === 'Enter' && window.dispatchEvent(new CustomEvent('route', { detail: 'profile' }))}>Profile</button>
    <button on:click={() => {
      const event = new CustomEvent('route', { detail: 'profile-settings' });
      window.dispatchEvent(event);
    }} on:keydown={(e) => e.key === 'Enter' && window.dispatchEvent(new CustomEvent('route', { detail: 'profile-settings' }))}>Profile Settings</button>
    <button on:click={() => {
      const event = new CustomEvent('route', { detail: 'app-settings' });
      window.dispatchEvent(event);
    }} on:keydown={(e) => e.key === 'Enter' && window.dispatchEvent(new CustomEvent('route', { detail: 'app-settings' }))}>App Settings</button>
    <!--<button on:click={() => {
      const event = new CustomEvent('route', { detail: 'merch' });
      window.dispatchEvent(event);
    }} on:keydown={(e) => e.key === 'Enter' && window.dispatchEvent(new CustomEvent('route', { detail: 'merch' }))}>Merch</button>-->1
    <button on:click={() => {
      const event = new CustomEvent('route', { detail: 'my-invites' });
      window.dispatchEvent(event);
    }} on:keydown={(e) => e.key === 'Enter' && window.dispatchEvent(new CustomEvent('route', { detail: 'my-invites' }))}>My Invites</button>
    {#if $authStore.user.id === 'admin_id_001'}
      <button on:click={() => {
        const event = new CustomEvent('route', { detail: 'admin' });
        window.dispatchEvent(event);
      }} on:keydown={(e) => e.key === 'Enter' && window.dispatchEvent(new CustomEvent('route', { detail: 'admin' }))}>Admin</button>
    {/if}
    <button on:click={logout} on:keydown={(e) => e.key === 'Enter' && logout()}>Logout</button>
  </div>
{/if}

<style>
  .right-menu { position: fixed; right: 0; top: 60px; width: 200px; background: var(--panel-color); box-shadow: -4px 0 8px rgba(0,0,0,0.1); padding: 10px; }
  .fade { animation: fade 0.5s; }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
</style>