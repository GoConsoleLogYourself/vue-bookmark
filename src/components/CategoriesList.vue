<script setup lang="ts">
import { useCategoriesStore } from "@/store/categories.store";
import { onMounted } from "vue";
import ButtonIcon from "./ButtonIcon.vue";
import PlusIcon from "@/icons/PlusIcon.vue";

const store = useCategoriesStore();

onMounted(() => {
  store.fetchCategories();
});
</script>

<template>
  <ul class="categoriesList">
    <li
      class="list-item"
      :key="category.id"
      v-for="category in store.categories"
    >
      <RouterLink active-class="active-link" :to="`/main/${category.alias}`"
        >{{ category.name }}
      </RouterLink>
    </li>
    <li class="list-item">
      <ButtonIcon @click="store.createCategory"><PlusIcon /></ButtonIcon>
    </li>
  </ul>
</template>

<style scoped>
.categoriesList {
  display: flex;
  flex-direction: column;
  gap: 34px;
  margin: 0;
  padding: 0;
}
.list-item {
  list-style: none;
  font-size: 14px;
}
.list-item a {
  text-decoration: none;
  transition: all 0.3s ease-in;
  color: var(--color-fg);
}
.list-item a:hover,
.list-item a.active-link {
  font-size: 24px;
  font-weight: 700;
}
</style>
