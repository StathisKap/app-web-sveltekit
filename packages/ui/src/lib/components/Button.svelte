<!--
 *
 *
 *
-->
<script lang="ts">
  import * as U from '../utils.js';
  import * as T from '../types.js';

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
    'bg-blue-800 text-white p-1 rounded-md hover:brightness-125 transition-all duration-300 active:scale-95 active:brightness-90',
    className
  )}
  onclick={onclick}
>
  {@render children?.()}
</button>
