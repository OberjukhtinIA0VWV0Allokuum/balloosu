<script>
    import { onMount } from 'svelte';
  
    let features = [];
  
    async function fetchFeatures() {
      const response = await fetch('/api/static/features');
      features = await response.json();
    }
  
    onMount(fetchFeatures);
  </script>
  
  <div class="features grid">
    {#each features as feature}
      <div class="card">
        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
        <a href="/donate">Donate to Support</a>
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