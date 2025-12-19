<script>
  import { authStore } from '../stores/auth.js';
    export let chatId; // For group invite
    let code = '';
    let role = 'member'; // For group
    let groups = []; // For BALLOO invite
    let roles = {}; // groupId: role
  
    async function generateInvite(isGroup = true) {
      const endpoint = isGroup ? `/api/invites/group/${chatId}` : '/api/invites/balloo';
      const body = isGroup ? { role } : { groups, roles };
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Authorization: `Bearer ${$authStore.token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      code = (await response.json()).code;
    }
  
    function copyCode() {
      navigator.clipboard.writeText(code);
    }
  </script>
  
  <div class="invitation">
    <button on:click={() => generateInvite(true)}>Generate Group Invite</button>
    <select bind:value={role}>
      <option>member</option>
      <option>admin</option>
    </select>
    <button on:click={() => generateInvite(false)}>Generate BALLOO Invite</button>
    <!-- Inputs for groups and roles -->
    {#if code}
      <p>Code: {code}</p>
      <button on:click={copyCode}>Copy</button>
    {/if}
  </div>
  
  <style>
    .invitation {
      padding: 10px;
      background: var(--panel-color);
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
  </style>