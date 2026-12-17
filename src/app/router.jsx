import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "@/shared/layouts/MainLayout";
import AccountLayout from "@/shared/layouts/AccountLayout";
import ProtectedRoute from "@/features/auth/components/ProtectedRoute";
import GuestRoute from "@/features/auth/components/GuestRoute";

// Route-level pages are code-split; <Suspense> lives in MainLayout.
const HomePage = lazy(() => import("@/features/home/pages/HomePage"));
const ShopPage = lazy(() => import("@/features/products/pages/ShopPage"));
const CategoryPage = lazy(
  () => import("@/features/products/pages/CategoryPage"),
);
const ProductDetailsPage = lazy(
  () => import("@/features/products/pages/ProductDetailsPage"),
);
const SearchResultsPage = lazy(
  () => import("@/features/products/pages/SearchResultsPage"),
);
const CartPage = lazy(() => import("@/features/cart/pages/CartPage"));
const WishlistPage = lazy(
  () => import("@/features/wishlist/pages/WishlistPage"),
);
const LoginPage = lazy(() => import("@/features/auth/pages/LoginPage"));
const RegisterPage = lazy(() => import("@/features/auth/pages/RegisterPage"));
const CheckoutPage = lazy(
  () => import("@/features/checkout/pages/CheckoutPage"),
);
const OrderSuccessPage = lazy(
  () => import("@/features/orders/pages/OrderSuccessPage"),
);
const MyOrdersPage = lazy(() => import("@/features/orders/pages/MyOrdersPage"));
const ProfilePage = lazy(() => import("@/features/profile/pages/ProfilePage"));
const AddressesPage = lazy(
  () => import("@/features/profile/pages/AddressesPage"),
);
const NotFoundPage = lazy(() => import("@/shared/pages/NotFoundPage"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "shop", element: <ShopPage /> },
      { path: "category/:slug", element: <CategoryPage /> },
      { path: "product/:id", element: <ProductDetailsPage /> },
      { path: "search", element: <SearchResultsPage /> },
      { path: "cart", element: <CartPage /> },
      { path: "wishlist", element: <WishlistPage /> },
      {
        element: <GuestRoute />,
        children: [
          { path: "login", element: <LoginPage /> },
          { path: "register", element: <RegisterPage /> },
        ],
      },
      {
        element: <ProtectedRoute />,
        children: [
          { path: "checkout", element: <CheckoutPage /> },
          { path: "order-success/:orderId", element: <OrderSuccessPage /> },
          {
            path: "account",
            element: <AccountLayout />,
            children: [
              { index: true, element: <Navigate to="profile" replace /> },
              { path: "profile", element: <ProfilePage /> },
              { path: "orders", element: <MyOrdersPage /> },
              { path: "addresses", element: <AddressesPage /> },
            ],
          },
        ],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
