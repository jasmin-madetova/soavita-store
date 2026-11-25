import { useQuery } from "@tanstack/react-query";
import { productsApi } from "../api";

export const PRODUCTS_KEY = ["products"];

export const useGetProducts = () => useQuery({
  queryKey: PRODUCTS_KEY,
  queryFn: productsApi.get,
  staleTime: 60_000,
});

export const useGetProductById = (id: number) => useQuery({
  queryKey: [...PRODUCTS_KEY, "detail", id],
  queryFn: () => productsApi.getById(id),
  enabled: Number.isFinite(id) && id > 0,
});
