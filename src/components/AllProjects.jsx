import React from "react";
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

const AllProjects = () => {
  const cards = [
    { id: 1, img: paul, title: "Кондиционирование и вентиляция ресторана Paul" },
    { id: 2, img: otel, title: "Установка систем вентиляции, кондиционирования и отопления в отеле" },
    { id: 3, img: muqarnas, title: "Вентиляция и кондиционирование клиники медицинской косметологии и пластики Mugarnas в Ташкенте" },
    { id: 4, img: binket, title: "Система кондиционирования и увлажнения воздуха на заводе Binket Group в Ташкенте" },
    { id: 5, img: kafe, title: "Вентиляция и кондиционирование частного дома-кафе Салом" },
    { id: 6, img: kirbay, title: "Вентиляция и кондиционирование резиденции Кибрай" },
    { id: 7, img: zero, title: "Вентиляция и кондиционирование коворкинг-центра GROUND ZERO в ТЕХНО ПЛАЗА" },
    { id: 8, img: pepsicola, title: "Чиллер для охлаждения жидкости на заводе Pepsi Cola" },
    { id: 9, img: badamzar, title: "Объект ТРЦ по адресу улица Тимирязева (Бадамзар)" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold border-l-4 border-cyan-600 pl-2 mb-6">
        Все проекты
      </h2>

      <div className="flex flex-wrap gap-6">
        {cards.map((card) => (
          <div key={card.id} className="relative w-full sm:w-[48%] lg:w-[30%] rounded-lg overflow-hidden shadow-lg">
            <img src={card.img} alt={card.title} className="w-full h-64 object-cover" />
            <div className="absolute inset-0 bg-black/40 flex items-end p-4 text-white">
              <p className="text-sm font-medium">{card.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <Link
          to="/"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          ← Назад
        </Link>
      </div>
    </div>
  );
};

export default AllProjects;
