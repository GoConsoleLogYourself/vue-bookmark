import { API_ROUTES, http } from "@/api";
import type { Categories } from "@/interfaces/categories.interface";
import { defineStore } from "pinia";
import { ref } from "vue";
import { v4 as uuidv4 } from "uuid";

export const useCategoriesStore = defineStore("categories", () => {
  const categories = ref<Categories[]>();
  const fetchCategories = async () => {
    try {
      const { data } = await http.get<Categories[]>(API_ROUTES.categories);
      categories.value = data;
    } catch (error) {
      console.log(error);
    }
  };
  const createCategory = async () => {
    const alias = uuidv4();
    try {
      const { data } = await http.post<Categories>(API_ROUTES.categories, {
        name: "Новая категория",
        alias,
      });
      categories.value?.push(data);
    } catch (error) {
      console.log(error);
    }
  };
  const updateCategory = async (name: string, alias: string, id: number) => {
    try {
      await http.put<Categories>(API_ROUTES.categories + "/" + id, {
        name,
        alias,
      });
    } catch (error) {
      console.log(error);
    }
    fetchCategories();
  };
  const deleteCategory = async (id: number) => {
    try {
      await http.delete<Categories>(API_ROUTES.categories + "/" + id);
    } catch (error) {
      console.log(error);
    }
    fetchCategories();
  };
  const getCategoryByAlias = (
    alias: string | string[] | undefined,
  ): Categories | undefined => {
    if (typeof alias == "string") {
      return categories.value?.find(c => c.alias == alias);
    }
  };
  return {
    categories,
    fetchCategories,
    createCategory,
    getCategoryByAlias,
    updateCategory,
    deleteCategory,
  };
});
