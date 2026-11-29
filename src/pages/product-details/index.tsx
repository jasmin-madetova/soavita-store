import { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
    Badge,
    Button,
    Container,
    Group,
    Image,
    Rating,
    SimpleGrid,
    Text,
} from "@mantine/core";

import { notifications } from "@mantine/notifications";

import {
    ArrowLeft2,
    Heart,
    ShoppingCart,
} from "iconsax-reactjs";

import { useGetProducts } from "../../components/products/queries";
import { useShopStore } from "../../store/useShopStore";
import { ROUTES } from "../../routes/routes";

const money = (value: number) =>
    `${value.toLocaleString("ru-RU", {
        maximumFractionDigits: 2,
    })}`;

const ProductDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const productId = Number(id);

    const {
        data: products = [],
        isPending,
        isError,
    } = useGetProducts();

    const product = useMemo(
        () => products.find((item) => item.id === productId),
        [products, productId],
    );

    const addToCart = useShopStore((state) => state.addToCart);
    const toggleFavorite = useShopStore((state) => state.toggleFavorite);

    const isFavorite = useShopStore((state) =>
        state.favorites.some((item) => item.id === productId),
    );

    if (isPending) {
        return (
            <Container size="lg" className="page-container">
                <Text>Загрузка товара...</Text>
            </Container>
        );
    }

    if (isError || !product) {
        return (
            <Container size="lg" className="page-container">
                <div className="state-panel">
                    <h2>Товар не найден</h2>

                    <Button
                        component={Link}
                        to={ROUTES.PRODUCTS}
                    >
                        Вернуться в каталог
                    </Button>
                </div>
            </Container>
        );
    }

    const handleAddToCart = () => {
        addToCart(product);

        notifications.show({
            title: "Добавлено в корзину",
            message: product.title,
            color: "dark",
        });
    };

    const handleFavorite = () => {
        toggleFavorite(product);

        notifications.show({
            title: isFavorite
                ? "Удалено из избранного"
                : "Добавлено в избранное",
            message: product.title,
            color: isFavorite ? "red" : "blue",
        });
    };

    return (
        <Container size="lg" className="page-container">
            <Button
                variant="subtle"
                color="dark"
                leftSection={<ArrowLeft2 size={17} />}
                onClick={() => navigate(-1)}
                mb="lg"
            >
                Назад
            </Button>

            <SimpleGrid
                cols={{ base: 1, md: 2 }}
                spacing="xl"
            >
                <div>
                    <Image
                        src={product.thumbnail}
                        alt={product.title}
                        radius="lg"
                        fit="cover"
                        h={420}
                    />

                    {product.images.length > 1 && (
                        <Group mt="md" gap="sm">
                            {product.images.map((image, index) => (
                                <Image
                                    key={`${image}- ${index}`}
                                    src={image}
                                    alt={`${product.title} ${index + 1}`}
                                    w={76}
                                    h={76}
                                    fit="cover"
                                    radius="md"
                                />
                            ))}
                        </Group>
                    )}
                </div>

                <div>
                    <Text c="dimmed" tt="uppercase" size="xs">
                        {product.category.replaceAll("-", " ")}
                    </Text>

                    <h1>{product.title}</h1>

                    <Group gap="xs" mb="md">
                        <Rating
                            value={product.rating}
                            fractions={2}
                            readOnly
                        />

                        <Text size="sm" c="dimmed">
                            {product.rating.toFixed(1)} / 5
                        </Text>
                    </Group>

                    {product.brand && (
                        <Text size="sm" c="dimmed" mb="sm">
                            Бренд: {product.brand}
                        </Text>
                    )}

                    <Text size="xl" fw={800} mb="md">
                        {money(product.price)}
                    </Text>

                    {product.discountPercentage > 0 && (
                        <Badge color="red" mb="md">
                            Скидка {Math.round(product.discountPercentage)}%
                        </Badge>
                    )}<Text fw={700} mb={6}>
                        Описание
                    </Text>

                    <Text lh={1.7} mb="lg">
                        {product.description || "Описание товара отсутствует."}
                    </Text>

                    <Text size="sm" c={product.stock > 0 ? "dimmed" : "red"} mb="lg">
                        {product.stock > 0 ? `В наличии: ${product.stock}` : "Нет в наличии"}
                    </Text>

                    <Group>
                        <Button
                            radius="md"
                            disabled={product.stock <= 0}
                            leftSection={<ShoppingCart size={17} />}
                            onClick={handleAddToCart}
                        >
                            Добавить в корзину
                        </Button>

                        <Button
                            variant="light"
                            color={isFavorite ? "blue" : "dark"}
                            leftSection={<Heart size={17} />}
                            onClick={handleFavorite}
                        >
                            {isFavorite
                                ? "Убрать из избранного"
                                : "В избранное"}
                        </Button>
                    </Group>
                </div>
            </SimpleGrid>
        </Container>
    );
};

export default ProductDetailsPage;