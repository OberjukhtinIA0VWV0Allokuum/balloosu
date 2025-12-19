<script>
    export let onClose;
    let step = 0;
    let steps = ['Step 1: Welcome', 'Step 2: Auth', 'Step 3: Chats', /* more */];
  </script>
  
  <div class="tutorial fade">
    <h1>Tutorial</h1>
    <p>{steps[step]}</p>
    <button on:click={() => step < steps.length - 1 ? step++ : onClose()}>Next</button>
    <button on:click={onClose}>Close</button>
  </div>
  
  <style>
    .tutorial {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: var(--panel-color);
      padding: 20px;
      box-shadow: 0 4px 8px rgba(0,0,0,0.2);
    }
  </style>