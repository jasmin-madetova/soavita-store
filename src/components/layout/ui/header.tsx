import { Badge, Container } from "@mantine/core";
import { Bag2, Heart, Home2, Shop } from "iconsax-reactjs";
import { Link, NavLink } from "react-router-dom";
import { ROUTES } from "../../../routes/routes";
import { selectCartCount, useShopStore } from "../../../store/useShopStore";

export const Header = () => {
  const cartCount = useShopStore(selectCartCount);
  const favoritesCount = useShopStore((state) => state.favorites.length);
  const links = [
    { to: ROUTES.HOME, label: "Главная", icon: Home2, end: true },
    { to: ROUTES.PRODUCTS, label: "Товары", icon: Shop },
    { to: ROUTES.FAVORITES, label: "Избранное", icon: Heart, count: favoritesCount },
    { to: ROUTES.CART, label: "Корзина", icon: Bag2, count: cartCount },
  ];

  return (
    <header className="site-header">
      <Container size="lg" className="header-inner">
        <Link to={ROUTES.HOME} className="brand" aria-label="Soavitá">Soavitá<span>store</span></Link>
        <nav className="desktop-nav" aria-label="Основная навигация">
          {links.map(({ to, label, icon: Icon, end, count }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              <Icon size={18} />
              <span>{label}</span>
              {count ? <Badge size="sm" variant="light" color="dark">{count}</Badge> : null}
            </NavLink>
          ))}
        </nav>
      </Container>
    </header>
  );
};
