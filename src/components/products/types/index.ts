export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface GetProductsParams {
  search?: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
}

export interface RawProductsResponse {
  products?: RawProduct[];
  data?: RawProduct[] | { products?: RawProduct[] };
}

export interface RawProduct {
  id?: number | string;
  productId?: number | string;
  product_id?: number | string;
  _id?: number | string;
  title: string;
  description?: string;
  price: number;
  category?: string;
  image?: string;
  thumbnail?: string;
  images?: string[];
  brand?: string;
  stock?: number;
  discountPercentage?: number;
  rating?: number | { rate?: number; count?: number };
}

const createProductId = (value: string): number => {
  let hash = 0;

  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return 1_000_000_000 + (hash % 1_000_000_000);
};

export const normalizeProduct = (item: RawProduct): Product => {
  const image = item.image ?? item.thumbnail ?? item.images?.[0] ?? "";

  const rawId = item.id ?? item.productId ?? item.product_id ?? item._id;

  let id: number;

  if (rawId !== undefined && rawId !== null && String(rawId).trim() !== "") {
    const numericId = Number(rawId);

    if (Number.isFinite(numericId)) {
      id = numericId;
    } else {
      id = createProductId(`${rawId}-${item.title}-${image}`);
    }
  } else {
    id = createProductId(
      `${item.title}-${item.category ?? ""}-${image}`,
    );
  }

  const rating =
    typeof item.rating === "number"
      ? item.rating
      : item.rating?.rate ?? 0;

  return {
    id,
    title: item.title,
    description: item.description ?? "",
    price: Number(item.price) || 0,
    discountPercentage: item.discountPercentage ?? 0,
    rating: Number(rating) || 0,
    stock: item.stock ?? 99,
    brand: item.brand ?? "",
    category: item.category ?? "Другое",
    thumbnail: image,
    images: item.images?.length ? item.images : image ? [image] : [],
  };
};