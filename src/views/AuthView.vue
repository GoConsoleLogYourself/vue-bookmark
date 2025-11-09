<script setup lang="ts">
import ButtonComp from "@/components/ButtonComp.vue";
import { useRouter } from "vue-router";

const router = useRouter();
const redirectToMain = () => {
  router.push({
    name: "main",
  });
};
</script>

<template>
  <div class="auth">
    <div class="auth__container">
      <h1 class="auth__header">Hello Eblan</h1>
      <ButtonComp @click="redirectToMain">Войти</ButtonComp>
    </div>
  </div>
</template>

<style scoped>
.auth {
  display: grid;
  place-items: center;
  min-height: 100vh;
}
.auth__header {
  font-size: 52px;
  font-weight: 700;
}
.auth__container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 52px;
}
</style>
