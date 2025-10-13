<script lang="ts">
  import {
    sendNotification,
    requestPermission,
    isPermissionGranted
  } from '@tauri-apps/plugin-notification';
  import * as UI from '@myapp/ui';

  let count = 0;
  let permissionStatus = '';

  async function handleClick() {
    console.log('Checking notification permission...');

    // Check if permission is already granted
    let permissionGranted = await isPermissionGranted();

    // If not granted, request it
    if (!permissionGranted) {
      const permission = await requestPermission();
      permissionGranted = permission === 'granted';
      permissionStatus = permission;
      console.log('Permission status:', permission);
    }

    // Only send if permission is granted
    if (permissionGranted) {
      console.log('Sending notification');
      try {
        await sendNotification({
          title: 'Hello from Tauri!',
          body: `You clicked ${count + 1} times!`,
        });
        console.log('Notification sent successfully');
      } catch (error) {
        console.error('Failed to send notification:', error);
      }
    } else {
      console.log('Notification permission denied');
      alert('Please enable notifications in settings');
    }

    count++;
  }
</script>

<main class="p-8">
  <h1 class="text-2xl font-bold mb-4">Hello World</h1>
  <UI.Button onclick={handleClick}>Click Me Again!</UI.Button>
  <div class="mt-4">
    Clicked {count} times
  </div>
  {#if permissionStatus}
    <div class="mt-2 text-sm">
      Permission: {permissionStatus}
    </div>
  {/if}
</main>