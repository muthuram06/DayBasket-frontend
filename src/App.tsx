import { Routes, Route, Link } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Checkout from "./pages/Checkout";
import MyAccount from "./pages/MyAccount";
import MyOrders from "./pages/MyOrders";
import Subscribe from "./pages/Subscribe";
import Subscriptions from "./pages/Subscriptions";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <div className="min-h-screen bg-[#FFF9ED]">
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/account" element={<MyAccount />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route path="/subscribe/:productId" element={<Subscribe />} />
            <Route path="/my-subscriptions" element={<Subscriptions />} />
          </Route>

          <Route
            path="*"
            element={
              <div className="min-h-[60vh] bg-[#FFF9ED] px-5 py-24 text-center">
                <h1 className="text-3xl font-bold text-[#1F2937]">
                  404 - Page Not Found
                </h1>
                <p className="mt-3 text-[#647067]">
                  The page you're looking for doesn't exist.
                </p>
                <Link to="/" className="mt-6 inline-block text-[#166534]">
                  Go Home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;