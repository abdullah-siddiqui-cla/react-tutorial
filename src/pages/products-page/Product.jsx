import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import httpClient from "../../utils/httpClient";
import { useLoaderStore } from "../../App";

export default function Product() {
  const { id } = useParams();

  const setLoading = useLoaderStore((state) => state.setLoading);

  const [product, setProduct] = useState(null);

  useEffect(() => {
    setLoading(true);
    httpClient
      .get(`/products/${id}`)
      .then(({ data }) => {
        setProduct(data);
      })
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div>
      <h1 className="text-9xl">{product?.title}</h1>
    </div>
  );
}
