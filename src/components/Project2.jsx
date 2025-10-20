import React from "react";
import otel from "../assets/otel.jpg"; 

const Project2 = () => {
  return (
    <div>
      <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          
          <div className="flex items-center">
            <img src="/images/logo.png" alt="Logo" className="h-10 object-contain" />
          </div>

          <ul className="hidden md:flex gap-8 font-medium text-gray-800">
            <li><a href="#home" className="hover:text-cyan-600 transition">Главная</a></li>
            <li><a href="#about" className="hover:text-cyan-600 transition">О нас</a></li>
            <li><a href="#services" className="hover:text-cyan-600 transition">Услуги</a></li>
            <li><a href="#projects" className="hover:text-cyan-600 transition">Проекты</a></li>
            <li><a href="#contacts" className="hover:text-cyan-600 transition">Контакты</a></li>
          </ul>

          <div className="hidden md:block">
            <button className="bg-cyan-600 text-white px-5 py-2 rounded-md hover:bg-cyan-700 transition">
              Оставить заявку
            </button>
          </div>

          <div className="md:hidden">
            <button className="text-gray-800 focus:outline-none">
              ☰
            </button>
          </div>
        </div>
      </nav>

      
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="text-sm text-gray-500 mb-4">
          Главная / Наши объекты / Установка систем вентиляции, кондиционирования и отопления в отеле
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Установка систем вентиляции, кондиционирования и отопления в отеле
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6 text-gray-700 leading-relaxed">
            <div>
              <h2 className="text-xl font-semibold mb-2">Техническое задание</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Установка систем вентиляции для номеров и общих помещений отеля.</li>
                <li>Кондиционирование ресторана и конференц-залов.</li>
                <li>Обеспечение комфортного микроклимата во всех жилых и административных зонах.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">Проектирование</h2>
              <p>
                Для данного объекта было предложено современное решение с использованием
                высокоэффективных систем кондиционирования и отопления. 
                Все оборудование было адаптировано под архитектурные особенности здания,
                обеспечивая минимальный уровень шума и максимальный комфорт для гостей.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">Результат</h2>
              <p>
                Система успешно внедрена, обеспечивая надежное кондиционирование и отопление
                всех помещений отеля. Клиент получил комплексное решение, соответствующее
                санитарным нормам и современным стандартам качества.
              </p>
            </div>
          </div>

          <div>
            <img
              src={otel}
              alt="Отель"
              className="w-full h-auto rounded shadow"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project2;
