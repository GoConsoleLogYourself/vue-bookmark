<script setup lang="ts">
import { onMounted, useTemplateRef } from "vue";

const data = defineModel<string>();
const input = useTemplateRef<HTMLInputElement>("input");
const { isFocused = false } = defineProps<{ isFocused?: boolean }>();
onMounted(() => {
  if (isFocused && input.value) {
    input.value.focus();
  }
});
</script>

<template>
  <input class="string-input" v-model="data" ref="input" />
</template>

<style scoped>
.string-input {
  border: none;
  border-bottom: 1px solid var(--color-fg);
  font-size: 24px;
  width: 200px;
}
.string-input::placeholder {
  color: var(--color-inactive);
}
</style>
