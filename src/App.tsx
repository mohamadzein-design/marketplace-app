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
import AccountLayout from './pages/storefront/account/AccountLayout';
import MyAccount from './pages/storefront/account/MyAccount';
import MyOrders from './pages/storefront/account/MyOrders';
import CurrentBalance from './pages/storefront/account/CurrentBalance';
import BillingRecords from './pages/storefront/account/BillingRecords';
import RechargeRecord from './pages/storefront/account/RechargeRecord';
import WithdrawalRecord from './pages/storefront/account/WithdrawalRecord';
import WalletManagement from './pages/storefront/account/WalletManagement';
import DeliveryAddress from './pages/storefront/account/DeliveryAddress';
import WholesaleManagement from './pages/storefront/account/WholesaleManagement';
import ShopDetails from './pages/storefront/account/ShopDetails';
import ProductManagement from './pages/storefront/account/ProductManagement';
import StoreOrders from './pages/storefront/account/StoreOrders';
import InternalMessage from './pages/storefront/account/InternalMessage';
import MyConsultations from './pages/storefront/account/MyConsultations';
import StorePage from './pages/storefront/StorePage';


function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          {/* 1. الصفحة الرئيسية (Splash) */}
          <Route path="/" element={<Splash />} />

          {/* 2. المتجر (Store) */}
          <Route path="/store" element={<StoreLayout />}>
            <Route path="account" element={<AccountLayout />}>

              <Route index element={<MyAccount />} />
              <Route path="balance" element={<CurrentBalance />} />
              <Route path="orders" element={<MyOrders />} />
              <Route path="billing" element={<BillingRecords />} />
              <Route path="recharge" element={<RechargeRecord />} />
              <Route path="withdraw" element={<WithdrawalRecord />} />
              <Route path="wallet" element={<WalletManagement />} />
              <Route path="address" element={<DeliveryAddress />} />
              <Route path="wholesale" element={<WholesaleManagement />} />
              <Route path="shop" element={<ShopDetails />} />
              <Route path="products" element={<ProductManagement />} />
              <Route path="store-orders" element={<StoreOrders />} />
              <Route path="messages" element={<InternalMessage />} />
              <Route path="consultations" element={<MyConsultations />} />
            </Route>
            <Route path="store/:storeId" element={<StorePage />} />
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