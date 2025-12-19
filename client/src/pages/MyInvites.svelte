<script>
    import { onMount } from 'svelte';
    import { authStore } from '../stores/auth.js';
  
    let invites = [];
  
    async function fetchInvites() {
      const response = await fetch('/api/invites/my', {
        headers: { Authorization: `Bearer ${$authStore.token}` }
      });
      invites = await response.json();
    }
  
    async function deleteInvite(id) {
      await fetch(`/api/invites/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${$authStore.token}` } });
      fetchInvites();
    }
  
    function copyCode(code) {
      navigator.clipboard.writeText(code);
    }
  
    onMount(fetchInvites);
  </script>
  
  <div class="my-invites grid">
    {#each invites as invite}
      <div class="card">
        <p>Date: {invite.date}</p>
        <p>Groups: {invite.groups.join(', ')}</p>
        <p>Clicks: {invite.clicks}</p>
        <button on:click={() => copyCode(invite.code)}>Copy</button>
        <button on:click={() => deleteInvite(invite.id)}>Delete</button>
      </div>
    {/each}
  </div>
  
  <style>
    .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }
    .card {
      padding: 10px;
      background: var(--panel-color);
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
  </style>