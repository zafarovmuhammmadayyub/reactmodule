import React, { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto bg-gray-100 p-6 rounded-xl shadow-md"
      >
        <h3 className="text-lg font-semibold mb-4">
          Bog‘lanish uchun ma'lumotlaringizni qoldiring:
        </h3>
        <input
          type="text"
          name="name"
          placeholder="Ismingiz"
          value={formData.name}
          onChange={handleChange}
          className="w-full border p-2 rounded mb-3"
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Telefon raqamingiz"
          value={formData.phone}
          onChange={handleChange}
          className="w-full border p-2 rounded mb-3"
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Yuborish
        </button>
      </form>

      {submitted && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded-xl shadow-xl text-center max-w-sm">
            <div className="text-green-600 text-4xl mb-2">✔</div>
            <p className="text-lg font-medium">
              Rahmat! Tez orada siz bilan bog‘lanamiz.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactForm;
