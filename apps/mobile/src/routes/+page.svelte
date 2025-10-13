<!--
 *
 *
 *
-->
<script lang="ts">
  import { Haptics, ImpactStyle } from '@capacitor/haptics';
  import { App } from '@capacitor/app';
  import { LocalNotifications } from '@capacitor/local-notifications';
  import { onMount } from 'svelte';
  import * as UI from '@myapp/ui';
  import * as C from '@myapp/core';

  /**
   *
   *
   *
   */
  let count = $state(0);
  let randomNumber: number | undefined = $state();
  let notificationPermission = $state<string>('');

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
</main>