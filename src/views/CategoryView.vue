<script setup lang="ts">
import type { Categories } from "@/interfaces/categories.interface";
import { useBookmarkStore } from "@/store/bookmark.store";
import { useCategoriesStore } from "@/store/categories.store";
import { onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const categoryStore = useCategoriesStore();
const bookmarkStore = useBookmarkStore();
const category = ref<Categories>();
onMounted(() => {
  category.value = categoryStore.getCategoryByAlias(route.params.alias);
  if (category.value) bookmarkStore.fetchBookmarks(category.value.id);
});
watch(
  () => ({
    alias: route.params.alias,
    categories: categoryStore.categories,
  }),
  data => {
    category.value = categoryStore.getCategoryByAlias(data.alias);
    if (category.value) bookmarkStore.fetchBookmarks(category.value.id);
  },
);
</script>

<template>
  Category
  {{ category?.name }}
  {{ bookmarkStore.bookmarks.length }}
</template>

<style scoped></style>
