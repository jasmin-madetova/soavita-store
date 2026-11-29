import { useEffect, useMemo, useState } from "react";
import { Button, Container, Group, Input, Text } from "@mantine/core";
import { CloseCircle, SearchNormal1 } from "iconsax-reactjs";
import { useForm } from "react-hook-form";
import { useGetProducts } from "../queries";
import { ProductGrid, ProductSkeletons } from "./product-grid";

type SearchValues = { search: string };
const PAGE_SIZE = 8;

export const ProductsContent = () => {
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const { register, watch, setValue } = useForm<SearchValues>({ defaultValues: { search: "" } });
  const watchedSearch = watch("search");
  const query = useGetProducts();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearch(watchedSearch.trim());
      setVisibleCount(PAGE_SIZE);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [watchedSearch]);

  const filteredProducts = useMemo(() => {
    const products = query.data ?? [];
    const normalizedSearch = search.toLocaleLowerCase();
    return products.filter((product) =>
      `${product.title} ${product.description} ${product.category}`.toLocaleLowerCase().includes(normalizedSearch),
    );
  }, [query.data, search]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  return (
    <Container size="lg" className="page-container">
      <div className="page-heading">
        <div>
          <Text c="dimmed" size="sm" mb={6}>КАТАЛОГ</Text>
          <h1>Товары</h1>
          <Text c="dimmed">Выбирайте с умом!</Text>
        </div>
        {!query.isPending && !query.isError && <Text c="dimmed" size="sm">Найдено: {filteredProducts.length}</Text>}
      </div>

      <div className="search-row">
        <Input
          className="catalog-search"
          size="md"
          leftSection={<SearchNormal1 size={18} />}
          rightSectionPointerEvents="all"
          rightSection={watchedSearch ? <CloseCircle size={18} className="clear-search" onClick={() => setValue("search", "")} /> : null}
          placeholder="Поиск товаров"
          aria-label="Поиск товаров"
          {...register("search")}
        />
      </div>

      {query.isPending ? <ProductSkeletons /> : query.isError ? (
        <div className="state-panel">
          <h2>Не удалось загрузить товары</h2>
          <Text c="dimmed" mb="md">Проверьте подключение к интернету и попробуйте ещё раз.</Text>
          <Button onClick={() => query.refetch()}>Повторить</Button>
        </div>
      ) : (
        <>
          <Group justify="space-between" mb="md">
            <Text fw={600} size="sm">{search ? `Результаты: «${search}»` : "Все товары"}</Text>
            <Text size="sm" c="dimmed">Показано {visibleProducts.length} из {filteredProducts.length}</Text>
          </Group>
          <ProductGrid products={visibleProducts} />
          {visibleCount < filteredProducts.length && (
            <div className="load-more-wrap">
              <Button variant="default" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>Показать ещё</Button>
            </div>
          )}
        </>
      )}
    </Container>
  );
};
