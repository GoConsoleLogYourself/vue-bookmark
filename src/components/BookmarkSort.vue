<script setup lang="ts">
const SORT_OPTIONS = [
  {
    option: "date",
    name: "По дате",
  },
  {
    option: "title",
    name: "По названию",
  },
];
const { option } = defineProps<{ option: string }>();
const emit = defineEmits<{ (e: "sort", option: string): void }>();
</script>

<template>
  <div class="sort">
    <button
      class="sort-item"
      :key="item.option"
      @click="() => emit('sort', item.option)"
      v-for="item in SORT_OPTIONS"
      :class="option == item.option ? 'active' : ''"
    >
      {{ item.name }}
    </button>
  </div>
</template>

<style scoped>
.sort {
  display: flex;
  gap: 8px;
  margin-top: 16px;
}
.sort-item {
  background: none;
  border: none;
  color: var(--color-inactive);
  font-size: 16px;
  cursor: pointer;
}
.sort-item.active {
  color: var(--color-fg);
  border-bottom: 2px solid var(--color-fg);
  font-weight: 700;
}
.sort-item:not(.active):hover {
  color: var(--color-fg);
}
</style>
