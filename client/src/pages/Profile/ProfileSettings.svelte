<script>
    import { authStore } from '../../stores/auth.js';
    import { settingsStore } from '../../stores/settings.js';
  
    let user = $authStore.user;
    let fio = user.fio;
    let birthDate = user.birthDate;
    let avatar = null;
    let useYandexDisk = user.use_yandex_disk;
    let error = '';
  
    function handleAvatar(e) {
      avatar = e.target.files[0];
    }
  
    async function updateProfile() {
      const formData = new FormData();
      formData.append('fio', fio);
      formData.append('birthDate', birthDate);
      if (avatar) formData.append('avatar', avatar);
      formData.append('use_yandex_disk', useYandexDisk);
  
      try {
        const response = await fetch('/api/auth/profile', {
          method: 'PUT',
          headers: { Authorization: `Bearer ${$authStore.token}` },
          body: formData
        });
        const data = await response.json();
        if (data.success) {
          authStore.update(store => ({ ...store, user: data.user }));
          // If changing Yandex, confirm
          if (useYandexDisk !== user.use_yandex_disk) {
            alert('Confirm Yandex Disk change');
          }
        } else {
          error = data.message;
        }
      } catch (err) {
        error = 'Error updating profile';
      }
    }
  </script>
  
  <div class="profile-settings">
    <h1>Profile Settings</h1>
    <input type="text" bind:value={fio} placeholder="FIO" />
    <input type="date" bind:value={birthDate} />
    <input type="file" on:change={handleAvatar} accept="image/*" />
    <label>
      <input type="checkbox" bind:checked={useYandexDisk} />
      Use Yandex Disk
    </label>
    <button on:click={updateProfile}>Update</button>
    {#if error}<p class="error">{error}</p>{/if}
  </div>
  
  <style>
    .profile-settings {
      display: flex;
      flex-direction: column;
      padding: 20px;
      background: var(--panel-color);
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }
  </style>