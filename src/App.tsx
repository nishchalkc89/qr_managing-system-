import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { CartProvider } from "./context/CartContext";
import { OrdersProvider } from "./context/OrdersContext";
import { Layout } from "./components/Layout";
import { Scan } from "./pages/Scan";
import { Home } from "./pages/Home";
import { Menu } from "./pages/Menu";
import { FoodDetails } from "./pages/FoodDetails";
import { Cart } from "./pages/Cart";
import { Checkout } from "./pages/Checkout";
import { PaymentSuccess } from "./pages/PaymentSuccess";
import { OrderTracking } from "./pages/OrderTracking";
import { Orders } from "./pages/Orders";
import { Profile } from "./pages/Profile";

function App() {
  return (
    <AppProvider>
      <CartProvider>
        <OrdersProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Scan />} />
                <Route path="/table/:tableId" element={<Home />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/food/:id" element={<FoodDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/payment-success" element={<PaymentSuccess />} />
                <Route path="/order/:orderId/tracking" element={<OrderTracking />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </OrdersProvider>
      </CartProvider>
    </AppProvider>
  );
}

export default App;
