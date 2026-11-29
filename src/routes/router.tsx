import { createBrowserRouter } from "react-router-dom";

import App from "../app/app";
import HomePage from "../pages/home-page";
import ProductsPage from "../pages/products";
import CartPage from "../pages/cart";
import FavoritesPage from "../pages/favorites";
import NotFoundPage from "../pages/not-found";
import ProductDetailsPage from "../pages/product-details";

import { ROUTES } from "./routes";

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <App />,

    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: ROUTES.PRODUCTS.slice(1),
        element: <ProductsPage />,
      },
      {
        path: "products/:id",
        element: <ProductDetailsPage />,
      },
      {
        path: ROUTES.CART.slice(1),
        element: <CartPage />,
      },
      {
        path: ROUTES.FAVORITES.slice(1),
        element: <FavoritesPage />,
      },
      {
        path: ROUTES.NOT_FOUND,
        element: <NotFoundPage />,
      },
    ],
  },
]);