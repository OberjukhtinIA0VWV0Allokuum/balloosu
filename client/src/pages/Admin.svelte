<script>
    import { onMount } from 'svelte';
    import { authStore } from '../stores/auth.js';
  
    let stats = {};
    let agents = [];
    let merch = [];
    let features = [];
    let newAgent = { name: '', id: '' };
    // Similar for merch, features
  
    async function fetchData() {
      const [statsRes, agentsRes, merchRes, featuresRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/admin/agents'),
        fetch('/api/admin/merch'),
        fetch('/api/admin/features')
      ].map(r => r.then(res => res.json())));
      stats = statsRes;
      agents = agentsRes;
      merch = merchRes;
      features = featuresRes;
    }
  
    async function addAgent() {
      await fetch('/api/admin/agents', { method: 'POST', body: JSON.stringify(newAgent) });
      fetchData();
    }
  
    async function editAgent(id, updates) {
      await fetch(`/api/admin/agents/${id}`, { method: 'PUT', body: JSON.stringify(updates) });
      fetchData();
    }
  
    async function deleteAgent(id) {
      await fetch(`/api/admin/agents/${id}`, { method: 'DELETE' });
      fetchData();
    }
  
    // Similar functions for merch, features
  
    async function updateFromGitHub() {
      await fetch('/api/admin/update-github', { method: 'POST' });
      alert('Updated');
    }
  
    onMount(() => {
      if ($authStore.user.id === 'admin_id_001') {
        fetchData();
      }
    });
  </script>
  
  <div class="admin">
    <h1>Admin Panel</h1>
    <pre>{JSON.stringify(stats, null, 2)}</pre>
    <h2>Agents</h2>
    {#each agents as agent}
      <div>{agent.name} <button on:click={() => editAgent(agent.id, { /* updates */ })}>Edit</button> <button on:click={() => deleteAgent(agent.id)}>Delete</button></div>
    {/each}
    <input bind:value={newAgent.name} />
    <button on:click={addAgent}>Add Agent</button>
    <!-- Similar for merch, features -->
    <button on:click={updateFromGitHub}>Update from GitHub</button>
  </div>
  
  <style>
    .admin {
      padding: 20px;
    }
  </style>