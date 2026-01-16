import axios from "axios";
import { create } from "zustand";

export const useTodoListStore = create((set) => ({
  products: [],
  categories:[],
  isLoading: false,
  error: null,
  categoryId:null,

  getProducts: async () => {
    try {
      set({ isLoading: true, error: null });

      const res = await axios.get("/data/data.json"); 
      set({ products: res.data.products });           

    } catch (e) {
      set({ error: e.response?.data?.message || "Products failed" });
    } finally {
      set({ isLoading: false });
    }
  },

  filterCategories: async () => {
    const res = await axios.get("/data/data.json")
    set({categories:res.data.categories})
  },
  setCategory: (id) => set({categoryId: id }),
  resetCategory: () => set({categoryId: null }),
}));
