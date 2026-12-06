import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Orders from './pages/Orders';
import Login from './pages/Login';
import AutoOrders from './pages/AutoOrders'; // استوردنا الصفحة

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/orders" element={<Orders />} />
          {/* ربطنا المسار بالصفحة الجديدة */}
          <Route path="/auto-orders" element={<AutoOrders />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}


export default App;