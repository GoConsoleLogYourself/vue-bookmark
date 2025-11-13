import { API_ROUTES, http } from "@/api";
import type { Bookmark } from "@/interfaces/bookmark.interface";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useBookmarkStore = defineStore("bookmarks", () => {
  const bookmarks = ref<Bookmark[]>([]);
  const activeSort = ref<string>("date");
  const fetchBookmarks = async (categoryId: number, sort: string) => {
    const { data } = await http.get<Bookmark[]>(
      API_ROUTES.bookmarks.get(categoryId),
      {
        params: {
          sort,
        },
      },
    );
    bookmarks.value = data;
  };
  const deleteBookmark = async (categoryId: number, id: number) => {
    await http.delete<Bookmark[]>(API_ROUTES.bookmarks.gelete(id));
    fetchBookmarks(categoryId, activeSort.value);
  };
  const addNewBookmark = async (url: string, categoryId: number) => {
    const { data } = await http.post<Bookmark>(API_ROUTES.bookmarks.add, {
      url,
      categoryId,
    });
    bookmarks.value.push(data);
  };
  return {
    bookmarks,
    activeSort,
    fetchBookmarks,
    deleteBookmark,
    addNewBookmark,
  };
});
