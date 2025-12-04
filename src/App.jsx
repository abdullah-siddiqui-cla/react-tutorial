import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/home-page/HomePage";
import AboutPage from "./pages/about-page/AboutPage";
import ProductsPage from "./pages/products-page/ProductsPage";
import Product from "./pages/products-page/Product";

function App() {
  // /products -> shows all products
  // /products/:id -> show the product for which is given inside the URL

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <section id="body" className="grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products/:id" element={<Product />} />
          <Route path="/products" element={<ProductsPage />}></Route>
        </Routes>
      </section>

      <Footer />
    </div>
  );
}

export default App;
