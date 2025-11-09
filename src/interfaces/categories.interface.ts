export interface Categories {
  id: number;
  name: string;
  alias: string;
  bookmarks: null;
}

export type CategoryCreate = Pick<Categories, "name" | "alias">;
