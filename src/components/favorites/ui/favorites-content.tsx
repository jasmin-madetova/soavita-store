import { Link } from "react-router-dom";
import { Button, Container, Text } from "@mantine/core";
import { Heart } from "iconsax-reactjs";
import { ProductGrid } from "../../products/ui/product-grid";
import { useShopStore } from "../../../store/useShopStore";
import { ROUTES } from "../../../routes/routes";

export const FavoritesContent = () => {
  const favorites = useShopStore((state) => state.favorites);

  return (
    <Container size="xl" className="page-container">
      <div className="page-heading">
        <div>
          <Text className="eyebrow dark-eyebrow">СОХРАНЁННОЕ</Text>
          <h1>
            Избранное<span className="brand-dot">.</span>
          </h1>
          <Text c="dimmed">Товары сохраненные.</Text>
        </div>
      </div>

      {favorites.length ? (
        <ProductGrid products={favorites} />
      ) : (
        <div className="empty-cart">
          <div className="empty-cart-icon">
            <Heart size={34} />
          </div>
          <h2>Список пока пуст</h2>
          <Text c="dimmed" ta="center">
            Нажмите ❤️ сердечко
          </Text>
          <Button component={Link} to={ROUTES.PRODUCTS} radius="md" mt="lg">
            Открыть каталог
          </Button>
        </div>
      )}
    </Container>
  );
};
