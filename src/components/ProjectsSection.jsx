import React, { useState } from "react";
import { Link } from "react-router-dom";

import paul from "../assets/paul.jpg";
import otel from "../assets/otel.jpg";
import muqarnas from "../assets/muqarnas.jpg";
import binket from "../assets/binket.jpg";
import kafe from "../assets/kafe.jpg";
import kirbay from "../assets/kirbay.jpg";
import zero from "../assets/zero.jpg";
import pepsicola from "../assets/pepsicola.jpg";
import badamzar from "../assets/badamzar.jpg";

const ProjectsSection = () => {
  const cards = [
    { id: 1, img: paul, title: "Кондиционирование и вентиляция ресторана Paul", link: "/projects/1" },
    { id: 2, img: otel, title: "Установка систем вентиляции, кондиционирования и отопления в отеле", link: "/projects/2" },
    { id: 3, img: muqarnas, title: "Вентиляция и кондиционирование клиники медицинской косметологии и пластики Mugarnas в Ташкенте", link: "/projects/3" },
    { id: 4, img: binket, title: "Система кондиционирования и увлажнения воздуха на заводе Binket Group в Ташкенте", link: "/projects/4" },
    { id: 5, img: kafe, title: "Вентиляция и кондиционирование частного дома-кафе Салом", link: "/projects/5" },
    { id: 6, img: kirbay, title: "Вентиляция и кондиционирование резиденции Кибрай", link: "/projects/6" },
    { id: 7, img: zero, title: "Вентиляция и кондиционирование коворкинг-центра GROUND ZERO в ТЕХНО ПЛАЗА", link: "/projects/7" },
    { id: 8, img: pepsicola, title: "Чиллер для охлаждения жидкости на заводе Pepsi Cola", link: "/projects/8" },
    { id: 9, img: badamzar, title: "Объект ТРЦ по адресу улица Тимирязева (Бадамзар)", link: "/projects/9" },
  ];

  const [startIndex, setStartIndex] = useState(0);
  const itemsPerPage = 4;

  const handleNext = () => setStartIndex((prev) => (prev + 1) % cards.length);
  const handlePrev = () => setStartIndex((prev) => (prev - 1 + cards.length) % cards.length);

  const visibleCards = [];
  for (let i = 0; i < itemsPerPage; i++) {
    visibleCards.push(cards[(startIndex + i) % cards.length]);
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold border-l-4 border-cyan-600 pl-2">Наши объекты</h2>
        <Link
          to="/all-projects"
          className="px-4 py-2 border rounded shadow hover:bg-gray-100 transition"
        >
          ВСЕ ПРОЕКТЫ
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {visibleCards.map((card) => (
          <div key={card.id} className="relative group rounded-lg overflow-hidden shadow-lg">
            <img src={card.img} alt={card.title} className="w-full h-64 object-cover" />

            <div className="absolute inset-0 bg-black/40 flex items-end p-4 text-white">
              <p className="text-sm font-medium">{card.title}</p>
            </div>

            <Link
              to={card.link}
              className="absolute inset-0 flex items-center justify-center bg-blue-900/80 text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition"
            >
              Подробнее →
            </Link>
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={handlePrev}
          className="px-4 py-2 border rounded shadow hover:bg-gray-100"
        >
          ←
        </button>
        <button
          onClick={handleNext}
          className="px-4 py-2 border rounded shadow bg-blue-900 text-white hover:bg-blue-700"
        >
          →
        </button>
      </div>
    </div>
  );
};

export default ProjectsSection;
