import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Orders from './pages/Orders';
import Login from './pages/Login';
import AutoOrders from './pages/AutoOrders';
import Splash from './pages/storefront/Splash';
import LanguageSelect from './pages/storefront/LanguageSelect';
import StoreLayout from './pages/storefront/StoreLayout';
import Home from './pages/storefront/Home';
import Cart from './pages/storefront/Cart';
import { CartProvider } from './pages/storefront/CartContext';
import AllProducts from './pages/storefront/AllProducts';

function App() {
  return (
    <CartProvider>
    <BrowserRouter>
      <Routes>
        
        <Route path="/languages" element={<LanguageSelect />} />
        {/* 1. واجهة الزبون (الرئيسية) */}
        <Route path="/" element={<Splash />} />

        {/* مسارات المتجر (Storefront) */}
        <Route path="/store" element={<StoreLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<AllProducts />} />
        </Route>

        {/* 2. لوحة التحكم (Admin) */}
        <Route path="/admin" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/admin/orders" element={<Orders />} />
          <Route path="/admin/auto-orders" element={<AutoOrders />} />
        </Route>

        {/* أي رابط غلط بيرجع للصفحة الرئيسية */}
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/store" element={<StoreLayout />}>
          <Route index element={<Home />} />
          <Route path="cart" element={<Cart />} />
        </Route>

      </Routes>
    </BrowserRouter>
    </CartProvider>
  );
}

export default App;