<script setup lang="ts"></script>

<template>
  <main class="index">
    <h1 class="index__header">Добро пожаловать, тварь.</h1>
    <p class="index__desc">
      Чтобы начать пользоваться этой хуйней создай категорию, долбоёб.
    </p>
  </main>
</template>

<style scoped>
.index {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 25px;
  min-height: 50vh;
}
.index__header {
  font-size: 24px;
  font-weight: 500;
}
.index__desc {
  font-size: 16px;
}
</style>
