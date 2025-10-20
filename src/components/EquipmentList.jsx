import React from "react";


const categories = [
  "Кондиционеры",
  "Вентиляция",
  "VRF системы",
  "Отопление",
  "Увлажнение",
  "Осушение",
  "Очистка воздуха",
  "Автоматика",
];

function slugify(title) {
  return title.toLowerCase().replace(/[^a-z0-9а-яё\s-]/gi, "").replace(/\s+/g, "-").replace(/-+/g, "-");
}

export function Equipment() {
  return (
    <div className="min-h-screen bg-[#f5f9fc] flex flex-col items-center py-16 px-6">
      <h2 className="text-[32px] font-bold text-[#0b2738] mb-10 tracking-tight">Оборудование</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((title, idx) => (
          <CategoryCard key={idx} title={title} />
        ))}
      </div>
    </div>
  );
}

function CategoryCard({ title }) {
  const to = `/products/${slugify(title)}`;
  return (
    <Link to={to} className="block transform hover:-translate-y-1 transition-all duration-150">
      <div className="w-[320px] h-[220px] bg-white border border-[#e2e8f0] shadow-sm flex flex-col p-5 text-black text-[18px] font-semibold">
        <div className="flex items-start justify-between">
          <div>{title}</div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-400">перейти</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#0ea5a8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
        <div className="mt-4 text-sm text-gray-600">Категория: {title}</div>
        <div className="mt-auto text-xs text-gray-400">Кликните, чтобы посмотреть товары</div>
      </div>
    </Link>
  );
}

const sampleProducts = Array.from({ length: 9 }).map((_, i) => ({
  id: i + 1,
  title: `Внутренний канальный блок VRF системы CHIGO CMV-V${40 + i}TA/HR1-C`,
  code: `A14${30 + i}`,
  price: i % 3 === 0 ? "Цена по запросу" : `${(450000 + i * 12300).toLocaleString()} Сум`,
  img: "/images/ducted-placeholder.png",
  specs: [
    "Расход воздуха м3/час — 450",
    "Габариты (ДхШхВ) — 814x467x210",
    "Потребляемая мощность — 320 Вт",
  ],
}));

export function ProductList() {
  const params = useParams();
  const navigate = useNavigate();
  const category = params.category ? params.category.replace(/-/g, " ") : "все категории";

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b border-[#e6eef3]">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img src="/images/logo-placeholder.png" alt="logo" className="h-10 w-auto" />
            <nav className="text-sm text-gray-500">Главная / Магазин / <span className="text-[#0b2738]">{category}</span></nav>
          </div>
          <div className="text-sm text-gray-600">товаров: {sampleProducts.length}</div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3">
          <div className="bg-[#f7fbfd] border border-[#e6eef3] p-6 rounded-sm">
            <h3 className="font-semibold text-[#0b2738] mb-4">Каталог</h3>
            <ul className="space-y-3 text-sm">
              {categories.map((c, i) => (
                <li key={i} className="flex items-center justify-between">
                  <button onClick={() => navigate(`/products/${slugify(c)}`)} className="text-left text-[#0b2738] hover:underline">{c}</button>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M6.293 9.293a1 1 0 011.414 0L10 11.586l2.293-2.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t pt-4">
              <h4 className="text-xs text-gray-500 uppercase">Фильтры</h4>
              <div className="mt-3 space-y-2 text-sm text-gray-600">
                <div className="flex items-center justify-between">
                  <div>ЦЕНА</div>
                  <div className="text-gray-400">▾</div>
                </div>
                <div className="flex items-center justify-between">
                  <div>ВЕС, КГ</div>
                  <div className="text-gray-400">▾</div>
                </div>
                <div className="flex items-center justify-between">
                  <div>МОЩНОСТЬ ОХЛАЖДЕНИЯ, КВТ</div>
                  <div className="text-gray-400">▾</div>
                </div>
              </div>
            </div>
          </div>
          
        </aside>

        <main className="lg:col-span-9">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-[28px] font-bold text-[#0b2738]">Мультизональные VRF системы</h1>
            <div className="text-sm text-gray-600">Сортировать: <select className="ml-2 border rounded px-2 py-1 text-sm"><option>По названию</option><option>По цене</option></select></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {sampleProducts.map((p) => (
              <article key={p.id} className="bg-white border border-[#e6eef3] shadow-sm rounded-sm overflow-hidden">
                <div className="flex items-start justify-between p-4">
                  <div className="flex items-center space-x-3">
                    <span className="bg-[#dff6f6] text-[#0ba9a9] text-xs px-3 py-1 rounded-full">Новинка</span>
                    <div className="text-xs text-gray-400">код: {p.code}</div>
                  </div>
                  <div className="text-sm text-gray-400">★ ★ ★ ★ ☆</div>
                </div>

                <div className="px-6 pb-4">
                  <img src={p.img} alt={p.title} className="w-full h-36 object-contain bg-[#f8fafc]" />
                </div>

                <div className="px-6 pb-6">
                  <h3 className="text-sm font-semibold text-[#0b2738] leading-snug mb-2">{p.title}</h3>
                  <div className="text-xs text-gray-500 mb-3">
                    {p.specs.map((s, i) => (
                      <div key={i}>{s}</div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <button className="bg-[#18a5b0] text-white text-sm px-4 py-2 rounded-sm">ПОДРОБНЕЕ</button>
                    <div className="text-right">
                      <div className="text-xs text-gray-400">нет в наличии</div>
                      <div className="text-sm font-semibold text-[#0b2738] mt-1">{p.price}</div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <nav className="inline-flex -space-x-px">
              <button className="px-3 py-2 border border-[#e6eef3]">1</button>
              <button className="px-3 py-2 border border-[#e6eef3]">2</button>
              <button className="px-3 py-2 border border-[#e6eef3]">3</button>
            </nav>
          </div>
        </main>
      </div>
    </div>
  );
}

export function ProductDetail() {
  const { id } = useParams();
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-4xl w-full p-6 bg-white border border-[#e6eef3] rounded-sm">
        <h2 className="text-2xl font-bold mb-4">Детали товара #{id}</h2>
        <p className="text-gray-600">Здесь будут подробные характеристики, фото и формы заказа.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Equipment />} />
        <Route path="/products/:category" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="*" element={<Equipment />} />
      </Routes>
    </Router>
  );
}

