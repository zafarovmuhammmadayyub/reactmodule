import { useState } from "react";

const types = [
  {
    id: 1,
    title: "ДЛЯ ЧАСТНЫХ ДОМОВ",
    img: "/images/home.jpg",
    icon: "🏠",
  },
  {
    id: 2,
    title: "ДЛЯ КАФЕ И РЕСТОРАНОВ",
    img: "/images/cafe.jpg",
    icon: "🍴",
  },
  {
    id: 3,
    title: "ДЛЯ КЛИНИК И МЕД. ЦЕНТРОВ",
    img: "/images/clinic.jpg",
    icon: "🏥",
  },
  {
    id: 4,
    title: "ДЛЯ ОТЕЛЕЙ",
    img: "/images/hotel.jpg",
    icon: "🏨",
  },
  {
    id: 5,
    title: "ДЛЯ ПРОМЫШЛЕННЫХ ОБЪЕКТОВ",
    img: "/images/industry.jpg",
    icon: "🏭",
  },
  {
    id: 6,
    title: "ДЛЯ ОФИСНЫХ ПОМЕЩЕНИЙ",
    img: "/images/office.jpg",
    icon: "🏢",
  },
];

export default function Types() {
  const [open, setOpen] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      setOpen(false);
      setSuccess(false);
    }, 2000);
  };

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold text-center mb-8">
        Типы помещений,{" "}
        <span className="text-blue-600">куда устанавливаются системы</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {types.map((t) => (
          <div
            key={t.id}
            className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer"
          >
            <img
              src={t.img}
              alt={t.title}
              className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex flex-col justify-center items-center transition-opacity duration-300">
              <span className="text-white text-4xl">{t.icon}</span>
              <h3 className="text-white font-bold mt-2">{t.title}</h3>
              <button
                onClick={() => setOpen(true)}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Подробнее
              </button>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg w-96 relative">
            {!success ? (
              <>
                <h3 className="text-xl font-bold mb-4 text-center">
                  Оставьте заявку
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Ваше имя"
                    className="w-full border p-2 rounded"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Телефон"
                    className="w-full border p-2 rounded"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                  >
                    Отправить
                  </button>
                </form>
              </>
            ) : (
              <div className="flex flex-col items-center">
                <span className="text-green-600 text-5xl">✔</span>
                <p className="mt-4 text-lg">Заявка отправлена!</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
