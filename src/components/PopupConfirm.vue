<script setup lang="ts">
import ButtonComp from "./ButtonComp.vue";

const { isOpened, text } = defineProps<{ isOpened: boolean; text: string }>();
const emit = defineEmits<{ (e: "ok"): void; (e: "cancel"): void }>();
</script>

<template>
  <Transition name="fade">
    <Teleport to="body">
      <div class="cover" v-if="isOpened">
        <div class="popup">
          {{ text }}
          <div class="actions">
            <ButtonComp @click="emit('ok')">ДА</ButtonComp>
            <ButtonComp @click="emit('cancel')">НЕТ</ButtonComp>
          </div>
        </div>
      </div>
    </Teleport>
  </Transition>
</template>

<style scoped>
.cover {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: var(--color-inactive);
  display: flex;
  align-items: center;
  justify-content: center;
}
.popup {
  padding: 20px;
  border-radius: 20px;
  background: var(--color-bg);
  min-width: 350px;
}
.actions {
  margin-top: 16px;
  display: flex;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
