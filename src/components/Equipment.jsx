import React from "react";
import { Link } from "react-router-dom";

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

export function Equipment() {
  return (
    <div className="min-h-screen bg-[#f5f9fc] flex flex-col items-center py-16 px-6">
      <h2 className="text-[32px] font-bold text-[#0b2738] mb-10 tracking-tight">Оборудование</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((title, idx) => (
          <CategoryCard key={idx} title={title} />
        ))}
      </div>
    </div>
  );
}

function CategoryCard({ title }) {
  const to = `/products/${slugify(title)}`;
  return (
    <Link to={to} className="block transform hover:-translate-y-1 transition-all duration-150">
      <div className="w-[320px] h-[220px] bg-white border border-[#e2e8f0] shadow-sm flex flex-col p-5 text-black text-[18px] font-semibold">
        <div className="flex items-start justify-between">
          <div>{title}</div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-400">перейти</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#0ea5a8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
        <div className="mt-4 text-sm text-gray-600">Категория: {title}</div>
      </div>
    </Link>
  );
}
export default Equipment;
