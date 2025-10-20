import React, { useState } from "react";

import dom from "../assets/dom.png";
import dom2 from "../assets/dom2.png";
import dom3 from "../assets/dom3.png";
import dom4 from "../assets/dom4.png";
import dom5 from "../assets/dom5.png";
import dom6 from "../assets/dom6.png";

const rooms = [
  { rasm: dom, title: "Для частных домов" },
  { rasm: dom2, title: "Для кафе и ресторанов" },
  { rasm: dom3, title: "Для клиник и мед. центров" },
  { rasm: dom4, title: "Для отелей" },
  { rasm: dom5, title: "Для промышленных объектов" },
  { rasm: dom6, title: "Для офисных помещений" },
];

const HomeSystems = () => {
  const [open, setOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const openModal = (room) => {
    setSelectedRoom(room);
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setSelectedRoom(null);
  };

  return (
    <div className="container mx-auto p-6">
      <div className="text-center">
        <h2 className="text-2xl text-gray-800 mb-6">
          Типы помещений,{" "}
          <span className="text-blue-500">куда устанавливаются системы</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {rooms.map((room, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer"
              onClick={() => openModal(room)}
            >
              <img
                src={room.rasm}
                alt={room.title}
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white opacity-0 group-hover:opacity-100 transition">
                <h3 className="mb-3 text-sm font-bold px-2 text-center">
                  {room.title}
                </h3>
                <span className="underline">Изучат</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {open && selectedRoom && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-96 p-6 relative">
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-600 hover:text-black text-xl"
            >
              ×
            </button>

            <h2 className="text-xl font-bold mb-4">
              {selectedRoom.title}
            </h2>
            <form className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Имя"
                className="border rounded px-3 py-2"
              />
              <input
                type="tel"
                placeholder="Телефон"
                className="border rounded px-3 py-2"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
              >
                Отправить
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomeSystems;
