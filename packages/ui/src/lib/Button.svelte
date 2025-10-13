<!--
 *
 *
 *
-->
<script lang="ts">
  import * as U from './utils.js';
  import * as T from './types.js';

  /**
   *
   *
   *
   */
  let { children, onclick, class: className = '' }: T.ButtonProps = $props();
</script>


<!--
 *
 *
 *
-->
<button
  class={U.cn(
    'bg-blue-500 text-white p-2 py-4 rounded-md',
    className
  )}
  onclick={onclick}
>
  {@render children?.()}
</button>
