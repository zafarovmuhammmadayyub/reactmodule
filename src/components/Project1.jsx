import React from "react";
import paul from "../assets/paul.jpg";

const Project1 = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 text-[#0b2738]">

    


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
      

      <h1 className="text-3xl mt-8 font-bold mb-8">
        Кондиционирование и вентиляция ресторана Paul
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-3">Техническое задание состояло в:</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>
                обеспечении вентиляцией кухни, зала ресторана, административных и бытовых помещений
                (санузлы, гардероб)
              </li>
              <li>
                кондиционировании зала ресторана (с разделением на курящий и некурящий залы),
                кондиционировании административных и бытовых помещений (санузлы, гардероб)
              </li>
              <li>
                обеспечении защитного воздушного барьера в холле ресторана от холодного и теплого
                воздуха, пыли и насекомых.
              </li>
            </ul>
          </section>

          <section>
            <p className="text-gray-700">
              Все эти помещения обладают различными характеристиками, поэтому было предложено
              комплексное решение от нашей компании:
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Проектирование</h2>
            <p className="text-gray-700 mb-3">
              Был составлен проект ОВиК в соответствии с санитарными нормами и правилами, на
              основании которого было спроектировано следующее оборудование:
            </p>
            <p className="text-gray-700">
              Полупромышленная система кондиционирования CARRIER (канального типа) модель
              38QUS060NT/42QSS060NS в кол-ве 3 комплектов обеспечивающая кондиционирование воздуха.
            </p>
            <p className="text-gray-700 mt-3">
              Эти системы устанавливаются за подвесным или подшивным потолком, а потому не нарушают
              сложившегося интерьера. Обычно такие кондиционеры располагаются над центром помещения,
              что позволяет создавать максимально равномерный фон, а кроме того, они практически
              бесшумны. Распределение охлажденного воздуха...
            </p>
          </section>
        </div>

        <div>
          <img
            src={paul}
            alt="Ресторан Paul"
            className="rounded shadow-md w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Project1;
