<script setup lang="ts">
import BookmarkAdd from "@/components/BookmarkAdd.vue";
import BookmarkCard from "@/components/BookmarkCard.vue";
import BookmarkSort from "@/components/BookmarkSort.vue";
import CategoryHeader from "@/components/CategoryHeader.vue";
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
  if (category.value)
    bookmarkStore.fetchBookmarks(category.value.id, bookmarkStore.activeSort);
});
watch(
  () => ({
    alias: route.params.alias,
    categories: categoryStore.categories,
  }),
  data => {
    category.value = categoryStore.getCategoryByAlias(data.alias);
    if (category.value)
      bookmarkStore.fetchBookmarks(category.value.id, bookmarkStore.activeSort);
  },
);
const sortBookmarks = (sort: string) => {
  bookmarkStore.activeSort = sort;
  if (category.value)
    bookmarkStore.fetchBookmarks(category.value.id, bookmarkStore.activeSort);
};
</script>

<template>
  <CategoryHeader v-if="category" :category="category" />
  <BookmarkSort :option="bookmarkStore.activeSort" @sort="sortBookmarks" />
  <div class="category-list">
    <BookmarkCard
      v-for="item in bookmarkStore.bookmarks"
      :key="item.id"
      v-bind="item"
      :created_at="new Date(item.created_at)"
    />
    <BookmarkAdd v-if="category" :category_id="category.id" />
  </div>
</template>

<style scoped>
.category-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(10, 350px);
  gap: 24px;
  margin-top: 30px;
}
</style>
