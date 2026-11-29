import { SimpleGrid, Skeleton, Text } from "@mantine/core";
import type { Product } from "../types";
import { ProductCard } from "./product-card";

export const ProductGrid = ({ products }: { products: Product[] }) => {
  if (!products.length) {
    return <div className="empty-state"><div className="empty-orb">⌕</div><h3>Ничего не найдено</h3><Text c="dimmed">Попробуйте ещё раз.</Text></div>;
  }

  return (
    <SimpleGrid cols={{ base: 1, xs: 2, md: 3, lg: 4 }} spacing="lg" verticalSpacing="lg">
      {products.map((product) => <ProductCard key={product.id} product={product} />)}
    </SimpleGrid>
  );
};

export const ProductSkeletons = () => (
  <SimpleGrid cols={{ base: 1, xs: 2, md: 3, lg: 4 }} spacing="lg">
    {Array.from({ length: 8 }, (_, index) => (
      <div className="skeleton-card" key={index}>
        <Skeleton height={180} radius="md" />
        <Skeleton height={12} mt="md" width="35%" />
        <Skeleton height={20} mt="sm" />
        <Skeleton height={12} mt="sm" />
        <Skeleton height={36} mt="lg" />
      </div>
    ))}
  </SimpleGrid>
);
