import React from "react";
import { Link } from "react-router-dom";

export default function ProductTile({ product, isPrimary }) {
  return (
    <div className="col-span-1">
      <div className="rounded shadow bg-white p-2">
        <Link to={`/products/${product.id}`}>{product.title}</Link>

        {isPrimary && <span>*</span>}
      </div>
    </div>
  );
}
