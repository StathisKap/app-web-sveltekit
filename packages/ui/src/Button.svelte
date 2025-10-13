<script lang="ts">
  let { onclick, children } = $props();
</script>

<!--<button
  {onclick}
  class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 active:bg-blue-700 transition-colors"
>-->
<button
  {onclick}
>
  {@render children?.()}
</button>


<style>
  button {
    padding: 10px;
    background-color: #000;
    color: #fff;
    border-radius: 5px;
    border: none;
    cursor: pointer;
  }
</style>