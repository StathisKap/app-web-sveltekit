<!--
 *
 *
 *
-->
<script lang="ts">
  let { children, onclick } = $props();
</script>


<!--
 *
 *
 *
-->
<button
  class="bg-blue-500 text-white p-2 rounded-md"
  onclick={onclick}
>
  {@render children?.()}
</button>
