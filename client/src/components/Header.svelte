<script>
  export let onToggleLeft;
  export let onToggleRight;
  export let title = 'BALLOO';
  export let showBack = false;
</script>

<header class="header" style="background: var(--gradient); box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
  <button class="logo" on:click={onToggleLeft} on:keydown={(e) => e.key === 'Enter' && onToggleLeft()}>Logo</button>
  {#if showBack}
    <button class="back" on:click={() => history.back()} on:keydown={(e) => e.key === 'Enter' && history.back()}>Back</button>
  {/if}
  <!-- Фикс A11y: button вместо h1 для clickable -->
  <button class="title" on:click={onToggleLeft} on:keydown={(e) => e.key === 'Enter' && onToggleLeft()}>{title}</button>
  <button class="mascot" on:click={onToggleRight} on:keydown={(e) => e.key === 'Enter' && onToggleRight()}>Mascot</button>
</header>

<style>
  .header { display: flex; align-items: center; justify-content: space-between; height: 60px; padding: 0 10px; position: fixed; top: 0; width: 100%; }
  button { background: var(--button-color); color: var(--text-color); border: none; padding: 10px; cursor: pointer; }
  .title { flex: 1; text-align: center; margin: 0; background: none; font-size: 1.5em; color: inherit; }
</style>