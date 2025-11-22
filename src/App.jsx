import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard/Dashboard';
import OrderProcessing from './pages/OrderProcessing/OrderProcessing';
import OrderList from './pages/OrderList/OrderList';
import ProductManagement from './pages/ProductManagement/ProductManagement';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="process" element={<OrderProcessing />} />
            <Route path="orders" element={<OrderList />} />
            <Route path="products" element={<ProductManagement />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
