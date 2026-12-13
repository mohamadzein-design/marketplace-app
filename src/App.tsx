import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Orders from './pages/Orders';
import Login from './pages/Login';
import AutoOrders from './pages/AutoOrders';
import Splash from './pages/storefront/Splash'; 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. واجهة الزبون (الرئيسية) */}
        <Route path="/" element={<Splash />} />
        
        {/* 2. لوحة التحكم (Admin) */}
        <Route path="/admin" element={<Login />} />
        
        <Route element={<Layout />}>
          <Route path="/admin/orders" element={<Orders />} />
          <Route path="/admin/auto-orders" element={<AutoOrders />} />
        </Route>
        
        {/* أي رابط غلط بيرجع للصفحة الرئيسية */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;