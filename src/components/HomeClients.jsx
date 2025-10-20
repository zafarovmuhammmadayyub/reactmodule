import React from "react";

import paulLogo from "../assets/paul_logo.png";
import cocaColaLogo from "../assets/coca_cola_logo.png";
import pepsiLogo from "../assets/pepsi_logo.png";
import asfamaLogo from "../assets/asfama_logo.png";
import muqarnasLogo from "../assets/muqarnas_logo.png";
import rayhonLogo from "../assets/rayhon_logo.png";
import aprilLogo from "../assets/april_logo.png";


const clients = [
  { img: paulLogo, name: "Paul" },
  { img: cocaColaLogo, name: "Coca Cola" },
  { img: pepsiLogo, name: "Pepsi" },
  { img: asfamaLogo, name: "Asfama" },
  { img: muqarnasLogo, name: "Muqarnas" },
  { img: rayhonLogo, name: "Rayhon" },
  { img: aprilLogo, name: "April" },
];

export default function HomeClients() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold border-l-4 border-sky-500 pl-2 mb-8">
          Наши клиенты
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 items-center">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-white shadow-md border rounded-lg flex items-center justify-center p-4 h-28 hover:shadow-lg transition"
            >
              <img
                src={client.img}
                alt={client.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
