import React from 'react';
import engineer2 from"../assets/engineer2.png";
import clouds from "../assets/clouds-bg.png";
const Banner = () => {
  return (
    <div className="relative bg-gradient-to-r from-blue-800 to-blue-400 text-white py-10 px-6">

              <img
                src={clouds}
                alt="Cloud background"
                className="absolute inset-0 w-full h-full object-cover opacity-30 z-0"
              />


      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-1/2">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Не нужно разбираться в технических подробностях оборудования и тонкостях монтажа
          </h1>
          <p className="text-lg mb-6">
            Наши высококвалифицированные специалисты с опытом работы более 5 лет, прошедшие 12 месячное обучение в ведущих европейских инженерных инжиниринговых компаниях (Carrier, Carel, Temocold), помогут вам:
          </p>
          <ul className="list-disc list-inside mb-6 space-y-2">
            <li>Подобрать оптимальное модель устройства и комплектующие к ним</li>
            <li>Провести монтаж техники и выполнить пуско-наладочные работы</li>
            <li>Гарантия 3 года на все оборудование</li>
            <li>Оставить прозрачное после монтажа и рекомендации</li>
          </ul>
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg">
            ОБСУДИТЬ ПРОЕКТ СО СПЕЦИАЛИСТОМ
          </button>
        </div>
        <div className="md:w-1/2 mt-6 md:mt-0 flex justify-end">
          <div className="flex space-x-4">
            <img src={engineer2} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;