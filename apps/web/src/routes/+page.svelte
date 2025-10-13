<script lang="ts">
  import { Button } from '@myapp/ui';
  let count = 0;

  async function handleClick() {
    count++;
  }
</script>

<main class="p-8">
  <h1 class="text-2xl font-bold mb-4">Hello World</h1>
  <Button onclick={handleClick}>Click Me Again!</Button>
  <div class="mt-4">
    Clicked {count} times
  </div>
</main>