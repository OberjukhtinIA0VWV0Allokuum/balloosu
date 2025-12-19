<script>
  import { authStore } from '../../stores/auth.js';

  let email = '';
  let password = '';
  let fio = '';
  let birthDate = '';
  let avatar = null;

  function handleAvatar(e) {
    avatar = e.target.files[0];
  }

  async function addProfile() {
    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);
    formData.append('fio', fio);
    formData.append('birthDate', birthDate);
    if (avatar) formData.append('avatar', avatar);

    try {
      const response = await fetch('/api/auth/add-profile', {
        method: 'POST',
        headers: { Authorization: `Bearer ${$authStore.token}` },
        body: formData
      });
      const data = await response.json();
      if (data.success) {
        authStore.update(store => ({ ...store, profiles: [...store.profiles, data.profile] }));
        // Dispatch custom event вместо goto
        const event = new CustomEvent('route', { detail: 'change-profile' });
        window.dispatchEvent(event);
      }
    } catch (err) {
      // Handle error
    }
  }
</script>

<div class="add-profile">
  <h1>Add Profile</h1>
  <input type="email" bind:value={email} placeholder="Email" />
  <input type="password" bind:value={password} placeholder="Password" />
  <input type="text" bind:value={fio} placeholder="FIO" />
  <input type="date" bind:value={birthDate} />
  <input type="file" on:change={handleAvatar} accept="image/*" />
  <button on:click={addProfile}>Add</button>
</div>

<style>
  /* Similar */
</style>