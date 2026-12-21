import api from "./api";
import type { Category, Product } from "../types";

// Fetch all active categories.
export const getCategories = async (): Promise<Category[]> => {
  const response = await api.get<Category[]>("/categories");
  return response.data;
};

// Fetch one category by ID.
export const getCategoryById = async (
  id: number
): Promise<Category> => {
  const response = await api.get<Category>(`/categories/${id}`);
  return response.data;
};

// Fetch all products.
export const getProducts = async (): Promise<Product[]> => {
  const response = await api.get<Product[]>("/products");
  return response.data;
};

// Fetch one product by ID.
export const getProductById = async (
  id: number
): Promise<Product> => {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
};

// Search products with optional keyword and category.
export const searchProducts = async (
  keyword?: string,
  categoryId?: number
): Promise<Product[]> => {
  const response = await api.get<Product[]>("/products/search", {
    params: {
      ...(keyword?.trim() ? { keyword: keyword.trim() } : {}),
      ...(categoryId ? { categoryId } : {}),
    },
  });

  return response.data;
};

// Fetch products belonging to a category.
export const getProductsByCategory = async (
  categoryId: number
): Promise<Product[]> => {
  const response = await api.get<Product[]>(
    `/products/category/${categoryId}`
  );

  return response.data;
};