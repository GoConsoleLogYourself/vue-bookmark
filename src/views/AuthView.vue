<script setup lang="ts">
import ButtonComp from "@/components/ButtonComp.vue";
import InputString from "@/components/InputString.vue";
import { useAuthStore } from "@/store/auth.store";
import { ref } from "vue";
import { useRouter } from "vue-router";

const form = ref<{ email: string; password: string }>({
  email: "",
  password: "",
});
const router = useRouter();
const authStore = useAuthStore();
const onSubmit = (e: Event) => {
  e.preventDefault();
  if (!form.value?.email || !form.value.password) return;
  const user = authStore.getUserInfo;
  if (!user?.email && !user?.password) {
    authStore.setUserInfo(form.value);
    console.log("new user created");
  } else if (
    user.email !== form.value.email &&
    user.password !== form.value.password
  ) {
    authStore.setUserInfo(form.value);
    console.log("another new user created");
  }
  router.push({
    name: "main",
  });
  form.value = { email: "", password: "" };
};
</script>

<template>
  <div class="auth">
    <div class="auth__container">
      <h1 class="auth__header">Hello Eblan</h1>
      <form class="auth__form" @submit="onSubmit">
        <InputString v-model="form.email" placeholder="Email" />
        <InputString
          v-model="form.password"
          placeholder="Password"
          type="password"
        />
        <ButtonComp type="submit">Войти</ButtonComp>
      </form>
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
.auth__form {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 52px;
}
</style>
