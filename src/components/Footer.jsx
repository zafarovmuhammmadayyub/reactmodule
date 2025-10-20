import React from "react";
import cloudsBg from "../assets/clouds-bg.png"; 

const Footer = () => {
  return (
    <footer
      className="text-white pt-12"
      style={{
        backgroundImage: `url(${cloudsBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-10">
        <div className="md:w-1/2">
          <h3 className="text-xl font-bold border-l-4 border-sky-500 pl-3 mb-6">
            Контакты
          </h3>

          <p className="mb-4">
            <span className="font-semibold">E-mail:</span>{" "}
            airengineering.group@gmail.com
          </p>

          <p className="mb-4 leading-6">
            <span className="font-semibold">Телефон:</span> <br />
            Отдел продаж: +998 (94) 004-60-60 <br />
            +998 (95) 155-60-60 <br />
            Отдел маркетинга: +998 (77) 004-00-74
          </p>

          <p className="mb-6 leading-6">
            <span className="font-semibold">Адрес:</span> <br />
            100052, Узбекистан, город Ташкент, М.Улугбекский район, ул. Дормон
            йули, 2 Б.
          </p>

          <button className="border border-white px-6 py-2 hover:bg-sky-500 transition">
            ПОСМОТРЕТЬ НА КАРТЕ
          </button>
        </div>

        <div className="bg-black/50 p-6 rounded-md md:w-1/2">
          <h3 className="text-xl font-bold mb-6">Оставьте заявку!</h3>

          <form className="flex flex-col gap-4">
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Имя"
                className="w-1/2 p-2 text-black outline-none"
              />
              <input
                type="text"
                placeholder="Телефон"
                className="w-1/2 p-2 text-black outline-none"
              />
            </div>

            <textarea
              placeholder="Техническое задание"
              rows="3"
              className="p-2 text-black outline-none"
            ></textarea>

            <div className="flex justify-between items-center">
              <label className="cursor-pointer">
                📎 Прикрепить файл
                <input type="file" hidden />
              </label>
              <button
                type="submit"
                className="bg-sky-500 px-6 py-2 text-white hover:bg-sky-600 transition"
              >
                ОТПРАВИТЬ
              </button>
            </div>

            <label className="text-sm flex items-center gap-2">
              <input type="checkbox" /> согласен с политикой конфиденциальности
              сайта
            </label>
          </form>
        </div>
      </div>

      <div className="bg-[#093968] mt-10 py-5 px-6 flex flex-col md:flex-row justify-between items-center text-sm">
        <div className="font-bold">Air Engineering Group</div>
        <ul className="flex gap-6 mt-4 md:mt-0">
          <li className="cursor-pointer">Оборудование</li>
          <li className="cursor-pointer">Бренды</li>
          <li className="cursor-pointer">Помещения</li>
          <li className="cursor-pointer">Специалисты</li>
          <li className="cursor-pointer">Объекты</li>
          <li className="cursor-pointer">Схема работы</li>
        </ul>
        <div className="text-right mt-4 md:mt-0">
          Отдел продаж: +998 (94) 004-60-60 <br />
          Отдел маркетинга: +998 (77) 004-00-74
        </div>
      </div>
    </footer>
  );
};

export default Footer;
