import { api } from "../../../api/api";
import {
  normalizeProduct,
  type Product,
  type RawProduct,
  type RawProductsResponse,
} from "../types";

const makeUniqueProducts = (products: Product[]): Product[] => {
  const usedIds = new Set<number>();

  return products.map((product, index) => {
    let id = product.id;
    if (!Number.isFinite(id) || usedIds.has(id)) {
      const text = `${product.title}-${index}`;
      id = 0;
      for (let i = 0; i < text.length; i++) {
        id = (id * 31 + text.charCodeAt(i)) >>> 0;
      }
      id += 1;
      while (usedIds.has(id)) {
        id++;
      }
    }

    usedIds.add(id);
    return { ...product, id };
  });
};

export const productsApi = {
  get: async (): Promise<Product[]> => {
    const { data } = await api.get<RawProduct[] | RawProductsResponse>("/products");
    let items: RawProduct[] = [];
    if (Array.isArray(data)) {
      items = data;
    } else if (Array.isArray(data.products)) {
      items = data.products;
    } else if (Array.isArray(data.data)) {
      items = data.data;
    }

    const products = items.map(normalizeProduct);
    return makeUniqueProducts(products);
  },

  getById: async (id: number): Promise<Product> => {
    const { data } = await api.get<RawProduct>(`/products/${id}`);

    return normalizeProduct(data);
  },
};