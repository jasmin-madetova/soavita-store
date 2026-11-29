import { Link } from "react-router-dom";
import {
  ActionIcon,
  Button,
  Container,
  Divider,
  Group,
  Image,
  Text,
} from "@mantine/core";
import { Add, ArrowLeft2, Bag2, Minus, Trash } from "iconsax-reactjs";
import { modals } from "@mantine/modals";
import { notifications } from "@mantine/notifications";
import { selectCartTotal, useShopStore } from "../../../store/useShopStore";
import { ROUTES } from "../../../routes/routes";


const money = (value: number) =>
  `${value.toLocaleString("ru-RU", { maximumFractionDigits: 2 })} ₽`;

export const CartContent = () => {
  const cart = useShopStore((state) => state.cart);
  const setQuantity = useShopStore((state) => state.setQuantity);
  const remove = useShopStore((state) => state.removeFromCart);
  const clearCart = useShopStore((state) => state.clearCart);
  const total = useShopStore(selectCartTotal);
  const itemCount = cart.length;


  const confirmRemove = (id: number, title: string) =>
    modals.openConfirmModal({
      title: "Удалить товар из корзины",
      children: <Text size="sm">«{title}» будет удалён из корзины</Text>,
      labels: { confirm: "Удалить", cancel: "Оставить" },
      confirmProps: { color: "red" },
      onConfirm: () => {
        remove(id);
        notifications.show({
          id: `remove-product-${id}`,
          title: "Товар удалён",
          message: title,
        });
      },
    });

  const confirmClear = () =>
    modals.openConfirmModal({
      title: "Очистить корзину",
      children: <Text size="sm">Все товары будут удалены из корзины!</Text>,
      labels: { confirm: "Очистить", cancel: "Отмена" },
      confirmProps: { color: "red" },
      onConfirm: () => {
        clearCart();
        notifications.show({
          title: "Корзина очищена",
          message: "Все товары удалены",
        });
      },
    });

  return (
    <Container size="xl" className="page-container">
      <div className="page-heading">
        <div>
          <Text className="eyebrow dark-eyebrow">ВАШИ ВЫБОРЫ</Text>
          <h1>
            Корзина<span className="brand-dot">.</span>
          </h1>
          <Text c="dimmed">Товары, которые вы добавили.</Text>
        </div>
        <Button
          component={Link}
          to={ROUTES.PRODUCTS}
          variant="subtle"
          color="dark"
          leftSection={<ArrowLeft2 size={17} />}
        >
          Продолжить - покупки
        </Button>
      </div>

      {!cart.length ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">
            <Bag2 size={34} />
          </div>
          <h2>Корзина пуста</h2>
          <Text c="dimmed" maw={360} ta="center">
            Добавьте товары из каталога, и они будут здесь
          </Text>
          <Button component={Link} to={ROUTES.PRODUCTS} radius="md" mt="lg">
            Перейти к товарам
          </Button>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="cart-items">
            <div className="cart-list-header">
              <Text fw={700}>
                Товары <span className="muted-count">({itemCount})</span>
              </Text>
              <Button
                variant="subtle"
                color="red"
                size="xs"
                onClick={confirmClear}
              >
                Очистить всё
              </Button>
            </div>

            {cart.map(({ product, quantity }) => (
              <article className="cart-item" key={product.id}>
                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  className="cart-product-image"
                  radius="md"
                />
                <div className="cart-product-info">
                  <Text className="cart-product-title">{product.title}</Text>
                  <Text size="xs" c="dimmed" lineClamp={1}>
                    {product.description}
                  </Text>
                  <Text fw={800} mt={8}>
                    {money(product.price)}
                  </Text>
                  <Group gap={8} mt="sm">
                    <div className="quantity-control">
                      <ActionIcon
                        variant="subtle"
                        color="dark"
                        size="sm"
                        onClick={() => setQuantity(product.id, quantity - 1)}
                        aria-label="Уменьшить количество"
                      >
                        <Minus size={14} />
                      </ActionIcon>
                      <span>{quantity}</span>
                      <ActionIcon
                        variant="subtle"
                        color="dark"
                        size="sm"
                        onClick={() => setQuantity(product.id, quantity + 1)}
                        aria-label="Увеличить количество"
                      >
                        <Add size={14} />
                      </ActionIcon>
                    </div>
                    <ActionIcon
                      variant="subtle"
                      color="red"
                      onClick={() => confirmRemove(product.id, product.title)}
                      aria-label="Удалить товар"
                    >
                      <Trash size={17} />
                    </ActionIcon>
                  </Group>
                </div>
                <div className="cart-item-total">
                  {money(product.price * quantity)}
                </div>
              </article>
            ))}
          </section>

          <aside className="order-summary">
            <Text className="eyebrow dark-eyebrow">ВАШ ЗАКАЗ</Text>
            <h3>Итого</h3>
            <div className="summary-line">
              <span>Товары ({itemCount})</span>
              <b>{money(total)}</b>
            </div>
            <div className="summary-line">
              <span>Доставка</span>
              <b className="free-shipping">Бесплатно</b>
            </div>
            <Divider my="md" />
            <div className="summary-total">
              <span>Оплатить</span>
              <b>{money(total)}</b>
            </div>
            <Button
              fullWidth
              radius="md"
              size="lg"
              mt="xl"
              onClick={() =>
                notifications.show({
                  title: "Ошибка",
                  message: "Пока что сейчас невозможно оплатить",
                  color: "blue",
                })
              }
            >
              Оформить заказ
            </Button>
            <Text size="xs" c="dimmed" mt="md" ta="center">
              Корзина сохраняется тут
            </Text>
          </aside>
        </div>
      )}
    </Container>
  );
};
