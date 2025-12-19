<script>
    export let data; // { questions: [{text, options}], anonymous, votes }
    export let messageId;
    let voted = false;
  
    async function vote(optionId) {
      if (!voted) {
        await fetch(`/api/attachment/vote/${messageId}`, {
          method: 'POST',
          body: JSON.stringify({ optionId })
        });
        voted = true;
        // Update data.votes
      }
    }
  </script>
  
  <div class="poll">
    {#each data.questions as q}
      <p>{q.text}</p>
      {#each q.options as opt}
        <button on:click={() => vote(opt.id)}>{opt.text} ({data.votes[opt.id] || 0})</button>
      {/each}
    {/each}
    {#if data.anonymous}<p>Anonymous</p>{/if}
    {#if voted}<p>Results: ...</p>{/if} <!-- Show results -->
  </div>
  
  <style>
    .poll {
      padding: 10px;
      background: var(--panel-color);
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
  </style>