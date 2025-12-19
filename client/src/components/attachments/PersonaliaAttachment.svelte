<script>
    export let data; // { items: [{text, options, multi}], selected }
    export let messageId;
  
    async function select(itemId, optionId) {
      await fetch(`/api/attachment/update/${messageId}`, {
        method: 'PUT',
        body: JSON.stringify({ itemId, optionId })
      });
      // Update selected
    }
  </script>
  
  <div class="personalia">
    {#each data.items as item}
      <p>{item.text}</p>
      {#if item.multi}
        {#each item.options as opt}
          <label><input type="checkbox" checked={data.selected.includes(opt.id)} on:change={() => select(item.id, opt.id)} /> {opt.text}</label>
        {/each}
      {:else}
        <select on:change={(e) => select(item.id, e.target.value)}>
          {#each item.options as opt}
            <option value={opt.id} selected={data.selected === opt.id}>{opt.text}</option>
          {/each}
        </select>
      {/if}
    {/each}
  </div>
  
  <style>
    .personalia {
      padding: 10px;
      background: var(--panel-color);
    }
  </style>