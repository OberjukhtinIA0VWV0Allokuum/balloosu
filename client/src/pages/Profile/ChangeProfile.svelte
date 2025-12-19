<script>
  import { createEventDispatcher, onMount } from 'svelte';
  import { authStore } from '../../stores/auth.js';

  const dispatch = createEventDispatcher();

  let profiles = $authStore.profiles;

  async function fetchProfiles() {
    const response = await fetch('/api/auth/profiles', {
      headers: { Authorization: `Bearer ${$authStore.token}` }
    });
    profiles = await response.json();
  }

  async function switchProfile(id) {
    const response = await fetch(`/api/auth/switch/${id}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${$authStore.token}` }
    });
    const data = await response.json();
    if (data.token) {
      authStore.update(store => ({ ...store, token: data.token, user: data.user }));
      dispatch('route', { detail: 'chats' });
    }
  }

  onMount(fetchProfiles);
</script>

<div class="change-profile">
  <h1>Change Profile</h1>
  {#each profiles as profile}
    <button on:click={() => switchProfile(profile.id)}>{profile.fio}</button>
  {/each}
</div>

<style>
  /* Similar styling */
</style>