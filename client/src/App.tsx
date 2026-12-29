import { Toaster } from "react-hot-toast";
import { Routes, Route } from "react-router-dom";
import AppLayout from "./pages/AppLayout";
import Login from "./pages/Login";
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import Products from "./pages/Products";
import ProductsPage from "./pages/ProductsPage";
import FlashDeals from "./pages/FlashDeals";
import CheckOut from "./pages/CheckOut";
import MyOrders from "./pages/MyOrders";
import OrderTracking from "./pages/OrderTracking";
import Addresses from "./pages/Addresses";
import ProtectedRoute from "./components/ProtectedRoute";
const App = () => {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#1b3022",
            color: "#fff",
            borderRadius: "12px",
            fontSize: "14px",
          },
        }}
      />
      <Routes>
        {/* Auth pages - No NavBar/Footer */}
        <Route path="/login" element={<Login />} />
        {/* Main pages - With Navbar/Footer */}
        <Route path="/" element={<AppLayout />}>
          {" "}
          // when the route is homepage you can use index instead of the path '/'
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductsPage />} />
          <Route path="product/:id" element={<ProductsPage />} />
          <Route path="search" element={<SearchResults />} />
          <Route path="deals" element={<FlashDeals />} />
          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="checkout" element={<CheckOut />} />
            <Route path="orders" element={<MyOrders />} />
            <Route path="orders/:id" element={<OrderTracking />} />
            <Route path="addresses" element={<Addresses />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
};

export default App;
