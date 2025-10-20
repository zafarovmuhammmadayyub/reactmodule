import React from "react";
import { useParams } from "react-router-dom";

export function ProductDetail() {
  const { id } = useParams();
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-4xl w-full p-6 bg-white border border-[#e6eef3] rounded-sm">
        <h2 className="text-2xl font-bold mb-4">Детали товара #{id}</h2>
        <p className="text-gray-600">Здесь будут подробные характеристики, фото и формы заказа.</p>
      </div>
    </div>
  );
}
export default ProductDetail;
