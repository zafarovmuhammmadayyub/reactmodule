import React, { useState } from "react";

import client1 from "../assets/client1.png";
import client2 from "../assets/client2.png";
import client3 from "../assets/client3.png";
import client4 from "../assets/client4.png";

const clients = [client1, client2, client3, client4];

export default function ClientsSection() {
  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? clients.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev === clients.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold border-l-4 border-sky-500 pl-2">
            Наши клиенты о нас
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {clients.map((client, i) => (
            <div key={i} className="block">
              <img
                src={client}
                alt={`client ${i + 1}`}
                className="w-full h-64 object-contain border shadow-sm"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={prevSlide}
            className="w-8 h-8 bg-white shadow flex items-center justify-center"
          >
            ←
          </button>
          <button
            onClick={nextSlide}
            className="w-8 h-8 bg-sky-900 text-white shadow flex items-center justify-center"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
