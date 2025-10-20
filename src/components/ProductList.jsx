import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const categories = [
  "Кондиционеры",
  "Вентиляция",
  "VRF системы",
  "Отопление",
  "Увлажнение",
  "Осушение",
  "Очистка воздуха",
  "Автоматика",
];

function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9а-яё\s-]/gi, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

const sampleProducts = Array.from({ length: 9 }).map((_, i) => ({
  id: i + 1,
  title: `Внутренний канальный блок VRF системы CHIGO CMV-V${40 + i}TA/HR1-C`,
  code: `A14${30 + i}`,
  price: 450000 + i * 12300,
  img: "/images/ducted-placeholder.png",
  specs: [
    "Расход воздуха м3/час — 450",
    "Габариты (ДхШхВ) — 814x467x210",
    "Потребляемая мощность — 320 Вт",
  ],
}));

export function ProductList() {
  const params = useParams();
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(items.length);

    const updateCart = () => {
      const items = JSON.parse(localStorage.getItem("cart")) || [];
      setCartCount(items.length);
    };
    window.addEventListener("storage", updateCart);
    return () => window.removeEventListener("storage", updateCart);
  }, []);

  const category = params.category
    ? params.category.replace(/-/g, " ")
    : "все категории";

  const addToCart = (product) => {
    const items = JSON.parse(localStorage.getItem("cart")) || [];

    const cleanProduct = {
      ...product,
      price:
        typeof product.price === "string"
          ? parseInt(product.price.replace(/\D/g, "")) || 0
          : product.price,
    };

    items.push(cleanProduct);
    localStorage.setItem("cart", JSON.stringify(items));
    setCartCount(items.length);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b border-[#e6eef3]">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img
              src="/images/logo-placeholder.png"
              alt="logo"
              className="h-10 w-auto"
            />
            <nav className="text-sm text-gray-500">
              Главная / Магазин /{" "}
              <span className="text-[#0b2738]">{category}</span>
            </nav>
          </div>
          <div className="text-sm text-gray-600">
            товаров: {sampleProducts.length}
          </div>

          <span className="cursor-pointer" onClick={() => navigate("/cart")}>
            Корзина 🛒 {cartCount > 0 && `(${cartCount})`}
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <main className="lg:col-span-9">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-[28px] font-bold text-[#0b2738]">
              Мультизональные VRF системы
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {sampleProducts.map((p) => (
              <article
                key={p.id}
                className="bg-white border border-[#e6eef3] shadow-sm rounded-sm overflow-hidden"
              >
                <div className="flex items-start justify-between p-4">
                  <div className="flex items-center space-x-3">
                    <span className="bg-[#dff6f6] text-[#0ba9a9] text-xs px-3 py-1 rounded-full">
                      Новинка
                    </span>
                    <div className="text-xs text-gray-400">код: {p.code}</div>
                  </div>
                  <div className="text-sm text-gray-400">★ ★ ★ ★ ☆</div>
                </div>

                <div className="px-6 pb-6">
                  <h3 className="text-sm font-semibold text-[#0b2738] leading-snug mb-2">
                    {p.title}
                  </h3>
                  <div className="text-xs text-gray-500 mb-3">
                    {p.specs.map((s, i) => (
                      <div key={i}>{s}</div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    {/* ✅ КУПИТ ТУГМА */}
                    <button
                      onClick={() => addToCart(p)}
                      className="bg-[#18a5b0] text-white text-sm px-4 py-2 rounded-sm"
                    >
                      купит
                    </button>
                    <div className="text-right">
                      <div className="text-xs text-gray-400">нет в наличии</div>
                      <div className="text-sm font-semibold text-[#0b2738] mt-1">
                        {p.price.toLocaleString()} Сум
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>


      
    </div>
  );
}

export default ProductList;
