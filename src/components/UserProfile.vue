<script setup lang="ts">
import { useProfileStore } from "@/store/profile.store";
import { onMounted } from "vue";

const store = useProfileStore();

onMounted(() => {
  store.fetchProfile();
});
</script>

<template>
  <div class="profile" v-if="store.profile">
    <img class="img" src="../assets/eblo.jpg" alt="ebalo" />
    <div>
      Привет, <strong>{{ store.profile.name }}</strong
      >!
    </div>
  </div>
</template>

<style scoped>
.profile {
  display: flex;
  flex-direction: column;
  gap: 24px;
  font-size: 18px;
  margin-bottom: 40px;
}
.img {
  width: 80px;
  border-radius: 50%;
  transition: all 0.3s ease-in;
}
.img:hover {
  width: 200px;
}
</style>
