import React, { useEffect, useState } from "react";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: ""
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    const loadCart = () => {
      const items = JSON.parse(localStorage.getItem("cart")) || [];
      setCart(items);
    };

    loadCart();
    window.addEventListener("storage", loadCart);
    return () => window.removeEventListener("storage", loadCart);
  }, []);

  const total = cart.reduce((sum, item) => {
    const price =
      typeof item.price === "string"
        ? parseInt(item.price.replace(/\D/g, "")) || 0
        : item.price;
    return sum + price;
  }, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    localStorage.removeItem("cart"); 
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-4">🛒 Savatcha</h1>

        {cart.length === 0 ? (
          <p className="text-gray-500">Savatcha bo‘sh</p>
        ) : (
          <>
            <ul className="divide-y divide-gray-200 mb-6">
              {cart.map((item, i) => (
                <li key={i} className="py-3 flex justify-between">
                  <span>{item.title}</span>
                  <span>
                    {(
                      typeof item.price === "number"
                        ? item.price
                        : parseInt(item.price.replace(/\D/g, "")) || 0
                    ).toLocaleString()}{" "}
                    Сум
                  </span>
                </li>
              ))}
            </ul>
            <div className="text-xl font-bold mb-4">
              Jami: {total.toLocaleString()} Сум
            </div>

            {!showForm ? (
              <button
                onClick={() => setShowForm(true)}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Buyurtma berish
              </button>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Ismingiz"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="w-full border p-2 rounded"
                />
                <input
                  type="tel"
                  placeholder="Telefon raqamingiz"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  required
                  className="w-full border p-2 rounded"
                />

                <div>
                  <label className="block mb-1 font-medium">
                    Manzilingizni tanlang:
                  </label>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.525595085146!2d69.27973781542061!3d41.31115807927113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b7a8a44c0c3%3A0x8b2a8cf0d8bfa7f7!2sTashkent!5e0!3m2!1sen!2s!4v1678342895048!5m2!1sen!2s"
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Maps"
                  ></iframe>

                  <input
                    type="text"
                    placeholder="Aniq manzilingizni yozing"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    required
                    className="w-full border p-2 rounded mt-2"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
                >
                  Buyurtma qilish
                </button>
              </form>
            )}
          </>
        )}

        {orderPlaced && (
          <p className="text-green-600 font-bold mt-4 text-center">
             Buyurtma qilindi! Tez orada siz bilan bog‘lanamiz.
          </p>
        )}
      </div>
    </div>
  );
};

export default Cart;
