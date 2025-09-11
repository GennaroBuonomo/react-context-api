import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from "./pages/HomePage";
import AboutUs from "./pages/AboutUs";
import ProductsPage from "./pages/ProductsPage";
import ProductsDetailsPage from './pages/ProductsDetailsPage';
import { BudgetProvider } from './contexts/BudgetContext';

function App() {
  return (
    <BudgetProvider>
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/products">
          <Route index element={<ProductsPage />} />
          <Route path=":id" element={<ProductsDetailsPage />} />   
         </Route>      
      </Routes>
     </BrowserRouter>
    </BudgetProvider>
  )
  
}

export default App
