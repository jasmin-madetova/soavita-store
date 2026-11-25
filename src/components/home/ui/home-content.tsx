import { Link } from "react-router-dom";
import { Button, Container, SimpleGrid, Text } from "@mantine/core";
import { ArrowRight2, Bag2, Heart, Shop } from "iconsax-reactjs";
import { ROUTES } from "../../../routes/routes";

export const HomeContent = () => (
  <main>
    <Container size="lg" className="home-container">
      <section className="hero-panel">
        <div className="hero-copy">
          <Text c="dimmed" size="sm" fw={600} mb="md">Soavitá Store</Text>
          <h1>Покупки<br />без лишнего.</h1>
          <Text c="dimmed" maw={430} mt="md" size="md">
            ОНЛАЙН МАГАЗИН ДЛЯ ВСЕГО 
          </Text>
          <Button component={Link} to={ROUTES.PRODUCTS} mt="xl" size="md" rightSection={<ArrowRight2 size={18} />}>
            Смотреть товары
          </Button>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-art-card hero-art-card-one"><Shop size={34} /></div>
          <div className="hero-art-card hero-art-card-two"><Bag2 size={30} /></div>
          <div className="hero-art-card hero-art-card-three"><Heart size={28} /></div>
        </div>
      </section>

      <section className="home-links">
        <div className="section-heading">
          <h2>Начните здесь</h2>
          <Text c="dimmed" size="sm">Основные разделы магазина</Text>
        </div>
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
          <Link to={ROUTES.PRODUCTS} className="home-link-card">
            <span className="home-link-icon"><Shop size={22} /></span>
            <span><b>Товары</b><small>Весь каталог</small></span>
            <ArrowRight2 size={18} className="home-link-arrow" />
          </Link>
          <Link to={ROUTES.FAVORITES} className="home-link-card">
            <span className="home-link-icon"><Heart size={22} /></span>
            <span><b>Избранное</b><small>То, что понравилось</small></span>
            <ArrowRight2 size={18} className="home-link-arrow" />
          </Link>
          <Link to={ROUTES.CART} className="home-link-card">
            <span className="home-link-icon"><Bag2 size={22} /></span>
            <span><b>Корзина</b><small>Ваш будущий заказ</small></span>
            <ArrowRight2 size={18} className="home-link-arrow" />
          </Link>
        </SimpleGrid>
      </section>
      <footer className="site-footer"><b>Soavitá Market</b><Text c="dimmed" size="sm">+998907032426...контакт</Text></footer>
    </Container>
  </main>
);
