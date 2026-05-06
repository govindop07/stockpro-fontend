import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProductList from './pages/products/ProductList';
import ProductDetail from './pages/products/ProductDetail';
import ProductForm from './pages/products/ProductForm';
import WarehouseList from './pages/warehouses/WarehouseList';
import WarehouseDetail from './pages/warehouses/WarehouseDetail';
import WarehouseForm from './pages/warehouses/WarehouseForm';
import StockManage from './pages/warehouses/StockManage';
import PurchaseList from './pages/purchases/PurchaseList';
import PurchaseDetail from './pages/purchases/PurchaseDetail';
import PurchaseForm from './pages/purchases/PurchaseForm';
import ReceiveGoods from './pages/purchases/ReceiveGoods';
import SupplierList from './pages/suppliers/SupplierList';
import SupplierDetail from './pages/suppliers/SupplierDetail';
import SupplierForm from './pages/suppliers/SupplierForm';
import MovementList from './pages/movements/MovementList';
import MovementHistory from './pages/movements/MovementHistory';
import AlertCentre from './pages/alerts/AlertCentre';
import ReportDashboard from './pages/reports/ReportDashboard';
import UserList from './pages/admin/UserList';
import UserForm from './pages/admin/UserForm';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/new" element={<ProductForm />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/products/:id/edit" element={<ProductForm />} />
            <Route path="/warehouses" element={<WarehouseList />} />
            <Route path="/warehouses/new" element={<ProtectedRoute roles={['ADMIN']}><WarehouseForm /></ProtectedRoute>} />
            <Route path="/warehouses/:id" element={<WarehouseDetail />} />
            <Route path="/warehouses/:id/edit" element={<ProtectedRoute roles={['ADMIN']}><WarehouseForm /></ProtectedRoute>} />
            <Route path="/warehouses/:id/stock" element={<StockManage />} />
            <Route path="/purchases" element={<ProtectedRoute roles={['OFFICER','MANAGER','ADMIN']}><PurchaseList /></ProtectedRoute>} />
            <Route path="/purchases/new" element={<ProtectedRoute roles={['OFFICER','MANAGER','ADMIN']}><PurchaseForm /></ProtectedRoute>} />
            <Route path="/purchases/:id" element={<ProtectedRoute roles={['OFFICER','MANAGER','ADMIN']}><PurchaseDetail /></ProtectedRoute>} />
            <Route path="/purchases/:id/receive" element={<ProtectedRoute roles={['OFFICER','MANAGER','ADMIN']}><ReceiveGoods /></ProtectedRoute>} />
            <Route path="/suppliers" element={<ProtectedRoute roles={['OFFICER','MANAGER','ADMIN']}><SupplierList /></ProtectedRoute>} />
            <Route path="/suppliers/new" element={<ProtectedRoute roles={['OFFICER','MANAGER','ADMIN']}><SupplierForm /></ProtectedRoute>} />
            <Route path="/suppliers/:id" element={<ProtectedRoute roles={['OFFICER','MANAGER','ADMIN']}><SupplierDetail /></ProtectedRoute>} />
            <Route path="/suppliers/:id/edit" element={<ProtectedRoute roles={['OFFICER','MANAGER','ADMIN']}><SupplierForm /></ProtectedRoute>} />
            <Route path="/movements" element={<MovementList />} />
            <Route path="/movements/history" element={<MovementHistory />} />
            <Route path="/alerts" element={<AlertCentre />} />
            <Route path="/reports" element={<ProtectedRoute roles={['MANAGER','ADMIN']}><ReportDashboard /></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute roles={['ADMIN']}><UserList /></ProtectedRoute>} />
            <Route path="/admin/users/new" element={<ProtectedRoute roles={['ADMIN']}><UserForm /></ProtectedRoute>} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
