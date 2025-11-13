<script setup lang="ts">
import type { Categories } from "@/interfaces/categories.interface";
import ButtonIcon from "./ButtonIcon.vue";
import EditIcon from "@/icons/EditIcon.vue";
import { ref } from "vue";
import InputString from "./InputString.vue";
import OkeyIcon from "@/icons/OkeyIcon.vue";
import DeleteIcon from "@/icons/DeleteIcon.vue";
import { useCategoriesStore } from "@/store/categories.store";
import { useRouter } from "vue-router";

const { category } = defineProps<{ category: Categories }>();
const categoryStore = useCategoriesStore();
const router = useRouter();
const isEdited = ref<boolean>();
const newCategoryName = ref<string>(category.name);

const toggleEdit = () => {
  isEdited.value = !isEdited.value;
};

const updateCategory = () => {
  if (!newCategoryName.value) return;
  categoryStore.updateCategory(
    newCategoryName.value,
    category.alias,
    category.id,
  );
  toggleEdit();
};
const deleteCategory = () => {
  categoryStore.deleteCategory(category.id);
  router.push({
    name: "main",
  });
};
</script>

<template>
  <div class="category__header">
    <h1 v-if="!isEdited">{{ category.name }}</h1>
    <div v-if="isEdited" class="edit">
      <InputString v-model="newCategoryName" is-focused />
      <ButtonIcon @click="updateCategory"><OkeyIcon /></ButtonIcon>
    </div>
    <div class="actions">
      <ButtonIcon v-if="!isEdited" @click="toggleEdit"><EditIcon /></ButtonIcon>
      <ButtonIcon @click="deleteCategory"><DeleteIcon /></ButtonIcon>
    </div>
  </div>
</template>

<style scoped>
.category__header {
  display: flex;
  justify-content: space-between;
  width: 100%;
}
.actions,
.edit {
  display: flex;
  gap: 8px;
}
</style>
