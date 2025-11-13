<script setup lang="ts">
import CategoriesList from "@/components/CategoriesList.vue";
import UserProfile from "@/components/UserProfile.vue";
</script>

<template>
  <main class="app">
    <nav class="nav">
      <UserProfile />
      <CategoriesList />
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
section {
  width: 100%;
}
</style>
