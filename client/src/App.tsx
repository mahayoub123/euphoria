import { Navigate, Route, Routes } from "react-router-dom";
import ProductDetails from "./pages/ProductDetails";
import Home from "./pages/Home";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import RegisterPage from "./pages/RegisterPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import WonmenPage from "./pages/WonmenPage";
import MenPage from "./pages/MenPage";
import WishlistPage from "./pages/account/WishlistPage";
import OrderDetailsPage from "./pages/account/OrderDetailsPage";
import MyOrdersPage from "./pages/account/MyOrdersPage";
import MyDetailsPage from "./pages/account/MyDetailsPage";
import MyInfoPage from "./pages/account/MyInfoPage";
import AccountLayout from "./components/AccountLayout";
import CheckoutPage from "./pages/CheckoutPage";
import CartPage from "./pages/CartPage";
import ProtectedRoute from "./components/ProtectedRoute";
import ShopPage from "./pages/ShopPage";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<SignInPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
      <Route path="/home" element={<Home />} />
      <Route path="/product/:category/:id" element={<ProductDetails />} />
      <Route path="/men" element={<MenPage />} />
      <Route path="/women" element={<WonmenPage />} />
      <Route path="/shop" element={<ShopPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />

        <Route path="/account" element={<AccountLayout />}>
          <Route index element={<Navigate to="info" replace />} />
          <Route path="info" element={<MyInfoPage />} />
          <Route path="details" element={<MyDetailsPage />} />
          <Route path="orders" element={<MyOrdersPage />} />
          <Route path="orders/:id" element={<OrderDetailsPage />} />
          <Route path="wishlist" element={<WishlistPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
