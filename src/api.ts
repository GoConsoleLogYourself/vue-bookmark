import axios from "axios";

export const API_ROUTES = {
  profile: "profile",
  categories: "categories",
  bookmarks: {
    get: (id: number) => `categories/${id}/bookmarks`,
    gelete: (id: number) => `bookmarks/${id}`,
    add: "bookmarks",
  },
};

export const http = axios.create({
  baseURL: "http://localhost:3000/api/",
  timeout: 10000,
});
