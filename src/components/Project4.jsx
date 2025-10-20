import React from "react";
import binket from "../assets/binket.jpg";

const Project4 = () => {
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
          Система кондиционирования на заводе Binket Group
        </h1>
        <img
          src={binket}
          alt="Binket Group"
          className="w-full h-[450px] object-cover rounded mb-6"
        />
        <p className="text-gray-700 leading-relaxed mb-4">
          Для крупного производственного предприятия Binket Group нами была 
          установлена система кондиционирования и увлажнения воздуха. 
          На заводах подобного масштаба крайне важно обеспечить стабильные 
          климатические условия для работы оборудования и сотрудников.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Система включает в себя мощные промышленные кондиционеры и 
          вентиляционные установки, работающие в автоматическом режиме. 
          Контроль температуры и влажности осуществляется при помощи 
          интеллектуальных датчиков.
        </p>
        <p className="text-gray-700 leading-relaxed">
          В результате внедрения системы предприятие получило стабильный 
          микроклимат, что напрямую влияет на качество продукции и 
          производительность сотрудников.
        </p>
      </div>
    </div>
  );
};

export default Project4;
