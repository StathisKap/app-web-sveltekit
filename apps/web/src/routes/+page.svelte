<!--
 *
 *
 *
-->
<script lang="ts">
  import * as UI from '@myapp/ui';
  import * as C from '@myapp/core';
  import * as API from '@myapp/api';
  import { env } from '$env/dynamic/public';
  import { onMount } from 'svelte';

  /**
   *
   *
   *
   */
  let count = $state(0);
  let users = $state<API.types.User[]>([]);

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

  /**
   *
   *
   *
   */
  async function getUsers() {
    const data = await API.home.users.getUsers();
    users = data;
  }

  /**
   *
   *
   *
   */
  onMount(async () => {
    API.supabase.supabaseClient.initialize(env.PUBLIC_SUPABASE_URL!, env.PUBLIC_SUPABASE_SERVICE_ROLE_KEY!);
    console.log('SUPABASE_URL', env.PUBLIC_SUPABASE_URL!);
    console.log('SUPABASE_SERVICE_ROLE_KEY', env.PUBLIC_SUPABASE_SERVICE_ROLE_KEY!);
    console.log('SUPABASE_CLIENT', API.supabase.supabaseClient.getClient());
  });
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
  <UI.Button onclick={getUsers}>Get Users!</UI.Button>
  <div class="mt-4">
    Clicked {count} times
  </div>
  <div class="mt-4">
    Users:
    {#each users as user}
      <div>{user.username}</div>
    {/each}
  </div>
</main>