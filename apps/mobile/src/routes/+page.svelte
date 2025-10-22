<!--
 *
 *
 *
-->
<script lang="ts">
  import { Haptics, ImpactStyle } from '@capacitor/haptics';
  import { App } from '@capacitor/app';
  import { LocalNotifications } from '@capacitor/local-notifications';
  import * as UI from '@myapp/ui';
  import * as C from '@myapp/core';
  import * as API from '@myapp/api';
  import { env } from '$env/dynamic/public';
  import { onMount } from 'svelte';

  /**
   *
   *
   *
   */
  let count = $state(0);
  let randomNumber: number | undefined = $state();
  let notificationPermission = $state<string>('');
  let users = $state<API.types.User[]>([]);

  /**
   *
   *
   *
   */
  async function handleClick() {
    await Haptics.impact({ style: ImpactStyle.Light });
    count++;
  }

  /**
   *
   *
   *
   */
  function handleGetRandomNumber() {
    randomNumber = C.getRandomNumber();
  }

  /**
   *
   *
   *
   */
  async function getUsers() {
    const data = await API.home.users.getUsers();
    users = data;
  }

  /**
   *
   *
   *
   */
  async function sendNotification() {
    console.log('Sending notification');
    const { display } = await LocalNotifications.checkPermissions();

    if (display === 'prompt' || display === 'prompt-with-rationale') {
      const { display: newStatus } = await LocalNotifications.requestPermissions();
      notificationPermission = newStatus;

      if (newStatus !== 'granted') {
        console.log('Notification permission denied');
        alert('Please enable notifications in your device settings');
        return;
      }
    } else if (display === 'denied') {
      alert('Notifications are disabled. Please enable them in settings.');
      return;
    }

    await Haptics.impact({ style: ImpactStyle.Medium });

    await LocalNotifications.schedule({
      notifications: [
        {
          id: Date.now(),
          title: 'Hello from Capacitor! 🎉',
          body: `You've clicked ${count} times and your random number is ${randomNumber || 'not generated yet'}`,
          schedule: { at: new Date(Date.now() + 1000) }, // 1 second from now
          sound: undefined, // Use default sound
          attachments: undefined,
          actionTypeId: '',
          extra: null
        }
      ]
    });

    console.log('Notification scheduled!');
  }

  /**
   *
   *
   *
   */
  onMount(async () => {
    API.supabase.supabaseClient.initialize(env.PUBLIC_SUPABASE_URL!, env.PUBLIC_SUPABASE_SERVICE_ROLE_KEY!);
    const { display } = await LocalNotifications.checkPermissions();
    notificationPermission = display;

    App.addListener('backButton', ({ canGoBack }) => {
      if (!canGoBack) {
        App.exitApp();
      } else {
        window.history.back();
      }
    });

    LocalNotifications.addListener('localNotificationReceived', notification => {
      console.log('Notification received:', notification);
    });

    LocalNotifications.addListener('localNotificationActionPerformed', action => {
      console.log('Notification action performed:', action);
    });
  });
</script>


<!--
 *
 *
 *
-->
<main class="flex flex-col items-center justify-start h-dvh gap-4 p-8">
  <h1 class="text-2xl font-bold mb-4 bg-red-500 w-full text-center">Hello World</h1>
  <div class="flex flex-col gap-2 w-full px-4">
    <UI.Button onclick={handleClick}>Click Me Again!</UI.Button>
    <UI.Button onclick={handleGetRandomNumber}>Get Random Number!</UI.Button>
    <UI.Button onclick={sendNotification}>
      Send Notification 🔔
    </UI.Button>
    <UI.Button onclick={getUsers}>
      Get Users
    </UI.Button>
  </div>
  <div class="mt-4">
    Clicked {count} times
  </div>
  {#if randomNumber}
    <div class="mt-4">
      Random Number: {randomNumber}
    </div>
  {/if}
  {#if notificationPermission}
    <div class="text-xs text-gray-500 mt-2">
      Notification permission: {notificationPermission}
    </div>
  {/if}
  {#if users.length > 0}
    <div class="mt-4">
      Users:
      {#each users as user}
        <div>{user.username}</div>
      {/each}
    </div>
  {/if}
</main>