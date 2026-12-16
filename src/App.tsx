import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Orders from './pages/Orders';
import Login from './pages/Login';
import AutoOrders from './pages/AutoOrders';
import Splash from './pages/storefront/Splash';
import StoreLayout from './pages/storefront/StoreLayout';
import Home from './pages/storefront/Home';
import Cart from './pages/storefront/Cart';
import AllProducts from './pages/storefront/AllProducts';
import ProductDetails from './pages/storefront/ProductDetails';
import LanguageSelect from './pages/storefront/LanguageSelect';
import { CartProvider } from './pages/storefront/CartContext';

function App() {
  return (
     <CartProvider>
    <BrowserRouter>
      <Routes>
        {/* 1. الصفحة الرئيسية (Splash) */}
        <Route path="/" element={<Splash />} />

        {/* 2. المتجر (Store) */}
        <Route path="/store" element={<StoreLayout />}>
          <Route index element={<Home />} />
          <Route path="cart" element={<Cart />} />
          <Route path="products" element={<AllProducts />} />
          <Route path="product/:id" element={<ProductDetails />} />
        </Route>

        {/* 3. لوحة التحكم (Admin) */}
        <Route path="/admin" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/admin/orders" element={<Orders />} />
          <Route path="/admin/auto-orders" element={<AutoOrders />} />
        </Route>

        <Route path="/languages" element={<LanguageSelect />} />

        {/* 4. أي رابط غلط */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
    </CartProvider>
  );
}

export default App;