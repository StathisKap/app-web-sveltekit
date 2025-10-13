<!--
 *
 *
 *
-->
<script lang="ts">
  import '../app.css';
  import { onMount } from 'svelte';

  /**
   *
   *
   *
   */
  export const ssr = false;

  /**
   *
   *
   *
   */
  let { children } = $props();

  /**
   *
   *
   *
   */
  onMount(async () => {
    const { StatusBar, Style } = await import('@capacitor/status-bar');
    const { SafeArea } = await import('capacitor-plugin-safe-area');

    await StatusBar.setStyle({ style: Style.Light });
    const safeArea = await SafeArea.getSafeAreaInsets();
    document.documentElement.style.setProperty('--safe-area-top', `${safeArea.insets.top}px`);
    document.documentElement.style.setProperty('--safe-area-bottom', `${safeArea.insets.bottom}px`);
  });
</script>


<!--
 *
 *
 *
-->
<div class="app" style="padding-top: var(--safe-area-top); padding-bottom: var(--safe-area-bottom);">
  {@render children?.()}
</div>