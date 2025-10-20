import React from "react";
import logo from "../assets/logo.png";
import mainScreen from "../assets/main-screen.png";
import clouds from "../assets/clouds-bg.png"; 

const Home = () => {
  return (
    <div className="font-sans bg-[#0c7cbf] min-h-screen text-white relative overflow-hidden">
      <img
        src={clouds}
        alt="Cloud background"
        className="absolute inset-0 w-full h-full object-cover opacity-30 z-0"
      />

      <header className="flex items-center justify-between px-12 py-4 relative z-10">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Logo" className="h-12" />
          <div className="leading-tight">
            <p className="font-semibold text-lg">Air Engineering Group</p>
            <p className="text-xs">инновационные решения климата</p>
          </div>
        </div>

        <nav className="flex items-center gap-6 text-[15px]">
          <a href="#" className="hover:underline">Оборудование</a>
          <a href="#" className="hover:underline">Бренды</a>
          <a href="#" className="hover:underline">Помещения</a>
          <a href="#" className="hover:underline">Специалисты</a>
          <a href="#" className="hover:underline">Выполненные объекты</a>
          <a href="#" className="hover:underline">Контакты</a>
        </nav>

        <div className="text-right text-sm leading-tight">
          <p className="font-semibold">
            Отдел продаж: <span className="font-normal">+(998 94) 604-60-60</span>
          </p>
          <p className="font-semibold">
            Отдел маркетинга: <span className="font-normal">+(998 77) 004-00-74</span>
          </p>
        </div>
      </header>

      <section className="relative overflow-hidden px-12 py-20 flex items-center justify-between z-10">
        <div className="max-w-xl">
          <h1 className="text-5xl font-bold mb-2">Air Engineering Group</h1>
          <p className="text-2xl mb-6 font-light">управляем климатом</p>
          <p className="mb-8 text-lg leading-relaxed">
            Поставка, проектирование, монтаж систем кондиционирования, вентиляции и отопления в Узбекистане
          </p>
          <button className="bg-[#33bff0] hover:bg-[#2aa7d4] transition-colors font-semibold text-white px-6 py-3 rounded">
            ЗАКАЗАТЬ БЕСПЛАТНУЮ КОНСУЛЬТАЦИЮ
          </button>
        </div>

        <img
          src={mainScreen}
          alt="Main screen"
          className="max-w-[480px] w-full relative z-10"
        />

        <div className="absolute bottom-0 left-12 right-12 flex gap-8 text-white">
          <div className="bg-[#0b5c8a]/80 p-6 rounded-md w-1/2">
            <h3 className="font-semibold text-lg mb-2">
              Гарантия по договору на все системы 3 года
            </h3>
            <p className="text-sm leading-relaxed">
              Техническая поддержка и сервисное обслуживание после завершения гарантии
            </p>
          </div>
          <div className="bg-[#0b5c8a]/80 p-6 rounded-md w-1/2">
            <h3 className="font-semibold text-lg mb-2">Лицензионный поставщик</h3>
            <p className="text-sm leading-relaxed">
              Климатического оборудования широкого назначения от ведущих мировых производителей.
            </p>
            <a href="#" className="mt-3 inline-block underline underline-offset-2">
              Показать сертификаты →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
