<script>
    export let data; // { items: [{text, checked}] }
    export let messageId;
  
    async function toggleCheck(itemId) {
      await fetch(`/api/attachment/update/${messageId}`, {
        method: 'PUT',
        body: JSON.stringify({ itemId, checked: !data.items.find(i => i.id === itemId).checked })
      });
      // Update local
    }
  </script>
  
  <ul class="list">
    {#each data.items as item}
      <li>
        <input type="checkbox" checked={item.checked} on:change={() => toggleCheck(item.id)} />
        {item.text}
      </li>
    {/each}
  </ul>
  
  <style>
    .list {
      list-style: none;
      padding: 0;
    }
  </style>