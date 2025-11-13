<script setup lang="ts">
import type { Bookmark } from "@/interfaces/bookmark.interface";
import ButtonIconBig from "./ButtonIconBig.vue";
import DeleteIcon from "@/icons/DeleteIcon.vue";
import LinkIcon from "@/icons/LinkIcon.vue";
import { useBookmarkStore } from "@/store/bookmark.store";
import { ref } from "vue";
import PopupConfirm from "./PopupConfirm.vue";

const { title, image, url, id, category_id } = defineProps<Bookmark>();
const bookmarkStore = useBookmarkStore();
const isOpened = ref<boolean>(false);

const openLink = () => {
  window.open(url, "_blank");
};
const deleteBookmark = () => {
  isOpened.value = !isOpened.value;
  bookmarkStore.deleteBookmark(category_id, id);
};
</script>

<template>
  <div class="bookmark-card">
    <div
      class="bookmark-img"
      :style="{ backgroundImage: `url(${image})` }"
    ></div>
    <div class="bookmark-title">{{ title }}</div>
    <div class="bookmark-footer">
      <ButtonIconBig @click="isOpened = !isOpened"
        ><DeleteIcon
      /></ButtonIconBig>
      <ButtonIconBig @click="openLink"><LinkIcon /></ButtonIconBig>
    </div>
    <PopupConfirm
      :is-opened="isOpened"
      text="Вы уверены ?"
      @cancel="isOpened = !isOpened"
      @ok="deleteBookmark"
    />
  </div>
</template>

<style scoped>
.bookmark-card {
  border-radius: 30px;
  background: var(--color-fg);
  box-shadow: 0px 10px 10px 0px rgba(245, 245, 247, 0.1);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.bookmark-title {
  color: var(--color-bg);
  font-size: 16px;
  font-weight: 500;
}
.bookmark-footer {
  display: flex;
  justify-content: space-between;
}
.bookmark-img {
  min-height: 160px;
  background-size: cover;
  background-repeat: no-repeat;
  border-radius: 20px;
  background-position: center;
}
</style>
