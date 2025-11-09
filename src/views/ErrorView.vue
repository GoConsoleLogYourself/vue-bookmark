<script setup lang="ts">
import ButtonComp from "@/components/ButtonComp.vue";
import { useRouter } from "vue-router";

const router = useRouter();
const redirectToMain = () => {
  router.push("/");
};
</script>

<template>
  <div class="error">
    <div class="error__container">
      <h1 class="error__header">404</h1>
      <ButtonComp @click="redirectToMain">На главную</ButtonComp>
    </div>
  </div>
</template>

<style scoped>
.error {
  display: grid;
  place-items: center;
  min-height: 100vh;
}
.error__header {
  font-size: 128px;
  font-weight: 700;
}
.error__container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 52px;
}
</style>
