<script lang="ts">
  let { onclick, children } = $props();
</script>

<button
  {onclick}
  class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 active:bg-blue-700 transition-colors"
>
  {@render children?.()}
</button>
