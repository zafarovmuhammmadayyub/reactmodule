import React from "react";
import business from "../assets/kirbay.jpg";

const Project6 = () => {
  return (
    <div>
      <div className="max-w-6xl mx-auto px-6 py-10">

        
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

        <h1 className="text-3xl mt-8 font-bold text-[#0b2738] mb-6">
          Вентиляция бизнес-центра Business Tower
        </h1>
        <img
          src={business}
          alt="Business Tower"
          className="w-full h-[450px] object-cover rounded mb-6"
        />
        <p className="text-gray-700 leading-relaxed mb-4">
          В современном бизнес-центре Business Tower мы реализовали проект 
          по установке центральной системы вентиляции и кондиционирования. 
          Главная задача заключалась в создании комфортных условий для 
          сотрудников и арендаторов офисов.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          В проекте применялись системы приточно-вытяжной вентиляции 
          с функцией рекуперации тепла, что позволяет значительно снизить 
          затраты на электроэнергию и отопление.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Сотрудники и арендаторы отмечают улучшение качества воздуха и 
          комфортную температуру в помещениях независимо от времени года.
        </p>
      </div>
    </div>
  );
};

export default Project6;
