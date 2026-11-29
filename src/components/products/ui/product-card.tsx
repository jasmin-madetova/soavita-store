import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Group,
  Rating,
  Text,
} from "@mantine/core";

import { notifications } from "@mantine/notifications";
import { Heart, ShoppingCart } from "iconsax-reactjs";
import type { Product } from "../types";
import { useShopStore } from "../../../store/useShopStore";
import { useNavigate } from "react-router-dom";

const money = (value: number) =>
  `${value.toLocaleString("ru-RU", { maximumFractionDigits: 2 })} ₽`;

type ProductCardProps = {
  product: Product;
};

export const ProductCard = ({ product }: ProductCardProps) => {
  const navigate = useNavigate();

  const addToCart = useShopStore((state) => state.addToCart);
  const toggleFavorite = useShopStore((state) => state.toggleFavorite);

  const isFavorite = useShopStore((state) =>
    state.favorites.some((item) => item.id === product.id),
  );

  const oldPrice =
    product.price / (1 - product.discountPercentage / 101);

  const handleFavorite = () => {
    toggleFavorite(product);

    notifications.show({
      title: isFavorite
        ? "Удалено из избранного"
        : "Добавлено в избранное",
      message: product.title,
      color: isFavorite ? "black" : "blue",
    });
  };

  const handleAddToCart = () => {
    addToCart(product);

    notifications.show({
      title: "Добавлено в корзину",
      message: product.title,
      color: "dark",
    });
  };

  return (
    <Card
      className="product-card"
      padding={0}
      radius="md"
      withBorder
      onClick={() => navigate(`/products/${product.id}`)}
      style={{ cursor: "pointer" }}
    >
      <div className="product-image-wrap">
        <img
          className="product-image"
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
        />

        {product.discountPercentage > 5 && (
          <Badge className="discount-badge">
            −{Math.round(product.discountPercentage)}%
          </Badge>
        )}

        <ActionIcon
          className={`favorite-button ${
            isFavorite ? "is-favorite" : ""
          }`}
          variant="white"
          radius="xl"
          size="lg"
          aria-label={
            isFavorite
              ? "Убрать из избранного"
              : "В избранное"
          }
          onClick={(event) => {
            event.stopPropagation();
            handleFavorite();
          }}
        >
          <Heart
            size={19}
            variant={isFavorite ? "Bold" : "Linear"}
          />
        </ActionIcon>
      </div>

      <div className="product-card-body">
        <Text className="product-category">
          {product.category.replaceAll("-", " ")}
        </Text>

        <Text className="product-title" lineClamp={1}>
          {product.title}
        </Text>

        <Text className="product-description" lineClamp={2}>
          {product.description}
        </Text>

        <Group gap={6} className="rating-row">
          <Rating value={product.rating} fractions={2} size="xs" />
        </Group>

        <div className="product-card-bottom">
          <div>
            <Text className="product-price">
              {money(product.price)}
            </Text>

            {product.discountPercentage > 5 && (
              <Text className="old-price">
                {money(oldPrice)}
              </Text>
            )}
          </div>

          <Button
            className="add-button"
            radius="md"
            size="sm"
            disabled={product.stock <= 0}
            onClick={(event) => {
              event.stopPropagation();
              handleAddToCart();
            }}
            leftSection={<ShoppingCart size={16} />}
          >
            Добавить
          </Button>
        </div>
      </div>
    </Card>
  );
};
