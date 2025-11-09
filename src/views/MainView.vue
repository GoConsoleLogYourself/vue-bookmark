<script setup lang="ts">
import ButtonIcon from "@/components/ButtonIcon.vue";
import CategoriesList from "@/components/CategoriesList.vue";
import UserProfile from "@/components/UserProfile.vue";
import PlusIcon from "@/icons/PlusIcon.vue";
import { useCategoriesStore } from "@/store/categories.store";
const store = useCategoriesStore();
</script>

<template>
  <main class="app">
    <nav class="nav">
      <UserProfile />
      <CategoriesList />
      <ButtonIcon @click="store.createCategory"><PlusIcon /></ButtonIcon>
    </nav>
    <section>
      <RouterView />
    </section>
  </main>
</template>

<style scoped>
.app {
  display: flex;
  min-height: calc(100vh - 140px);
  gap: 200px;
  max-width: 1450px;
  margin: 140px auto 0 auto;
}
.nav {
  min-width: 320px;
}
</style>
