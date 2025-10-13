<!--
 *
 *
 *
-->
<script lang="ts">
  import * as UI from '@myapp/ui';
  import * as C from '@myapp/core';

  let count = 0;

  /**
   *
   *
   *
   */
  async function handleClick() {
    count++;
  }

  /**
   *
   *
   *
   */
  function handleGetRandomNumber() {
    const randomNumber = C.getRandomNumber();
    console.log(randomNumber);
  }
</script>


<!--
 *
 *
 *
-->
<main class="p-8">
  <h1 class="text-2xl font-bold mb-4">Hello World</h1>
  <UI.Button onclick={handleClick}>Click Me Again!</UI.Button>
  <UI.Button onclick={handleGetRandomNumber}>Get Random Number!</UI.Button>
  <div class="mt-4">
    Clicked {count} times
  </div>
</main>