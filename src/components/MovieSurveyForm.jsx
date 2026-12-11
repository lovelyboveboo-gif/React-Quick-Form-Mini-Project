import { useState } from "react";

// รูปแบบอีเมล: ข้อความ@ข้อความ.ข้อความ และห้ามมีช่องว่าง
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function MovieSurveyForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  // ตรวจข้อมูลทุกช่อง แล้วคืนค่าเป็น object ของข้อความ error
  const validate = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "กรุณากรอกชื่อ";
    }

    if (!email.trim()) {
      newErrors.email = "กรุณากรอกอีเมล";
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      newErrors.email = "รูปแบบอีเมลไม่ถูกต้อง";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // กันไม่ให้หน้าเว็บรีโหลดตอนกดส่ง
    setErrors(validate());
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-xl space-y-6 rounded-xl bg-white p-8 shadow-md"
    >
      <h1 className="text-2xl font-bold text-gray-900">Movie Survey</h1>

      <div>
        <label htmlFor="name" className="mb-1 block font-medium text-gray-700">
          ชื่อ <span className="text-red-500">*</span>
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
        />
        {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block font-medium text-gray-700">
          อีเมล <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
        />
        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
      >
        ส่งแบบสำรวจ
      </button>
    </form>
  );
}
