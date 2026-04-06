import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SidebarProvider } from './contexts/SidebarContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Acquisition from './pages/Acquisition';
import Activation from './pages/Activation';
import Engagement from './pages/Engagement';
import Revenue from './pages/Revenue';
import Retention from './pages/Retention';
import ProductUsage from './pages/ProductUsage';

export default function App() {
  return (
    <ThemeProvider>
      <SidebarProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/acquisition" element={<Acquisition />} />
              <Route path="/activation" element={<Activation />} />
              <Route path="/engagement" element={<Engagement />} />
              <Route path="/revenue" element={<Revenue />} />
              <Route path="/retention" element={<Retention />} />
              <Route path="/product-usage" element={<ProductUsage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </SidebarProvider>
    </ThemeProvider>
  );
}
