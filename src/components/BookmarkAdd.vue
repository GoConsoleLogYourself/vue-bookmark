<script setup lang="ts">
import { ref } from "vue";
import ButtonIcon from "./ButtonIcon.vue";
import PlusIcon from "@/icons/PlusIcon.vue";
import InputString from "./InputString.vue";
import OkeyIcon from "@/icons/OkeyIcon.vue";
import { useBookmarkStore } from "@/store/bookmark.store";

const { category_id } = defineProps<{ category_id: number }>();
const bookmarkStore = useBookmarkStore();
const isEdited = ref<boolean>(false);
const newUrl = ref<string>();
const toggleIsEdited = () => {
  isEdited.value = !isEdited.value;
};
const addBookmark = () => {
  if (!newUrl.value) return;
  bookmarkStore.addNewBookmark(newUrl.value, category_id);
  console.log(newUrl.value, category_id);
  newUrl.value = "";
  toggleIsEdited();
};
</script>

<template>
  <div class="bookmark-add">
    <ButtonIcon :size="48" v-if="!isEdited" @click="toggleIsEdited"
      ><PlusIcon
    /></ButtonIcon>
    <div v-else class="bookmark-imput">
      <InputString v-model="newUrl" is-focused />
      <ButtonIcon @click="addBookmark"><OkeyIcon /></ButtonIcon>
    </div>
  </div>
</template>

<style scoped>
.bookmark-add {
  border-radius: 30px;
  border: 1px solid var(--color-fg);
  display: flex;
  align-items: center;
  justify-content: center;
}
.bookmark-imput {
  display: flex;
  gap: 8px;
}
</style>
