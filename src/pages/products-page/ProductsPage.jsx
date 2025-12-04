import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import ProductTile from "./ProductTile";

export default function ProductsPage() {
  // /products -> ProductsPage
  // /products/2 -> ProductsPage + Product

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      });
  }, []);

  return (
    <div>
      <h1 className="text-5xl">Products</h1>

      <div className="grid grid-cols-3 mt-2 gap-2">
        {products.map((prod) => (
          <ProductTile product={prod} isPrimary={prod.id === 5} key={prod.id} />
        ))}
      </div>
    </div>
  );
}
