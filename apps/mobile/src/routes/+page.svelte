<script lang="ts">
  import { onMount } from 'svelte';
  import { Button } from '@myapp/ui';

  async function handleClick() {
    const { Haptics, ImpactStyle } = await import('@capacitor/haptics');
    await Haptics.impact({ style: ImpactStyle.Light });
  }

  onMount(async () => {
    const { App } = await import('@capacitor/app');
    App.addListener('backButton', ({ canGoBack }) => {
      if (!canGoBack) {
        App.exitApp();
      } else {
        window.history.back();
      }
    });
  });
</script>

<main class="p-8">
  <h1 class="text-2xl font-bold mb-4">Hello World</h1>

  <Button onclick={handleClick}>Click Me Again!</Button>
</main>