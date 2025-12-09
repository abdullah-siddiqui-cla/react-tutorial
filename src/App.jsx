import React, { useState } from "react";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/home-page/HomePage";
import AboutPage from "./pages/about-page/AboutPage";
import ProductsPage from "./pages/products-page/ProductsPage";
import Product from "./pages/products-page/Product";
import Loader from "./components/Loader";
import { LoaderProvider } from "./contexts/LoaderContext";
import SignInPage from "./pages/SignInPage";
import UseRefPage from "./pages/UseRefPage";
import { create } from "zustand";

export const useLoaderStore = create((set) => {
  return {
    loading: false,
    setLoading: (loading) => set({ loading }),
  };
});

function App() {
  // /products -> shows all products
  // /products/:id -> show the product for which is given inside the URL

  // const [myState, setMyState] = useState(false);

  // app -> UseRefPage -> UseRefDemo

  const [showLoader, setShowLoader] = useState(false);
  const loading = useLoaderStore((state) => state.loading);

  return (
    <LoaderProvider loading={showLoader} setLoading={setShowLoader}>
      <div className="">
        <Loader show={loading} />

        <div className="flex flex-col min-h-screen">
          <Navbar />

          <section id="body" className="grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/products/:id" element={<Product />} />
              <Route path="/products" element={<ProductsPage />}></Route>
              <Route path="/signin" element={<SignInPage />}></Route>
              <Route path="/use-ref" element={<UseRefPage />}></Route>
            </Routes>
          </section>

          <Footer />
        </div>
      </div>
    </LoaderProvider>
  );
}

export default App;
