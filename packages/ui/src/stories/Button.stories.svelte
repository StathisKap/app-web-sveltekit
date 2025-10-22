<!--
 *
 *
 *
-->
<script context="module" lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { Button } from "../lib/index.js";
  import * as T from "../lib/types.js";

  /**
   *
   *
   *
   */
  const { Story } = defineMeta<T.ButtonProps, typeof Button>({
    title: "Components/Button",
    component: Button,
    tags: ["autodocs"],
    argTypes: {
      onclick: {
        action: "clicked",
        description: "Click handler for the button",
      },
      class: {
        control: "text",
        description: "Additional CSS classes",
      },
      children: {
        control: false,
        description: "Button content",
      },
    },
  });
</script>


<!--
 *
 *
 *
-->
<Story name="Default">
  <Button onclick={() => console.log("clicked")}>Click me</Button>
</Story>


<!--
 *
 *
 *
-->
<Story name="Long Text">
  <Button onclick={() => console.log("clicked")}>
    Click me with a long text
  </Button>
</Story>
