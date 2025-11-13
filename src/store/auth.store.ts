import { defineStore } from "pinia";
import { computed, ref } from "vue";

const AUTH_STORE_EMAIL = "auth-store-email";
const AUTH_STORE_PASSWORD = "auth-store-password";
interface UserProps {
  email: string | null;
  password: string | null;
}
export const useAuthStore = defineStore("auth", () => {
  const userInfo = ref<UserProps>({ email: "", password: "" });
  const initialEmail = localStorage.getItem(AUTH_STORE_EMAIL);
  const initialPassword = localStorage.getItem(AUTH_STORE_PASSWORD);
  if (initialEmail) {
    userInfo.value.email = initialEmail;
  }
  if (initialPassword) {
    userInfo.value.password = initialPassword;
  }
  const setUserInfo = (data: UserProps) => {
    userInfo.value = data;
    if (data.email?.length) localStorage.setItem(AUTH_STORE_EMAIL, data.email);
    if (data.password?.length)
      localStorage.setItem(AUTH_STORE_PASSWORD, data.password);
  };
  const getUserInfo = computed(() => userInfo.value);
  return { getUserInfo, setUserInfo };
});
