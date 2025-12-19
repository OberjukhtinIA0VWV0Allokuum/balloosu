<script>
    // Если ничего не передать — покажет только заголовок
    export let title = "В разработке";
    export let description = null;
    export let linkText = null;
    export let linkUrl = "/donate";
    export let preamble = null;
    export let IsError = false;
  </script>
  
  <div class="under-dev">
    {#if IsError}<div class="icon_E">❗</div>{:else}<div class="icon">🚧</div>{/if}
    <h1>{title}</h1>
    
    {#if description}
      <p class="description">{description}</p>
    {/if}
    
    {#if preamble}
      <p class="preamble">{preamble}</p>
    {/if}
    
    {#if linkText}
      <a href={linkUrl} class="support-link">
        {linkText}
      </a>
    {/if}
  </div>
  
  <style>
    .under-dev {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 60px 20px;
      min-height: 70vh;
      min-height: 70vh;
      background: var(--panel-color);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
    .icon {
      font-size: 80px;
      margin-bottom: 20px;
    }
    .icon_E {
      font-size: 80px;
      margin-bottom: 20px;
      border:10px dotted #ff5252;
    }
    h1 {
      font-size: 32px;
      margin: 0 0 24px;
      color: var(--text-color);
    }
    .description {
      font-size: 18px;
      max-width: 500px;
      line-height: 1.6;
      color: var(--text-color);
      margin: 0 0 20px;
    }
    .preamble {
      font-size: 16px;
      color: #888;
      margin: 0 0 30px;
    }
    .support-link {
      display: inline-block;
      background: inline-block;
      padding: 14px 32px;
      background: #ff6b6b;
      color: white;
      font-size: 18px;
      text-decoration: none;
      border-radius: 0;
      box-shadow: 0 6px 12px rgba(255,107,107,0.4);
      transition: all 0.2s;
    }
    .support-link:hover {
      background: #ff5252;
      transform: translateY(-2px);
      box-shadow: 0 8px 16px rgba(255,107,107,0.5);
    }
  </style>