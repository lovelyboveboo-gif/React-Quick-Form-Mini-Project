import { useState } from "react";
import { movies } from "../constants/movies";
import SurveySummary from "./SurveySummary";

// รูปแบบอีเมล: ข้อความ@ข้อความ.ข้อความ และห้ามมีช่องว่าง
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function MovieSurveyForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedMovie, setSelectedMovie] = useState("");
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // ตรวจข้อมูลทุกช่อง แล้วคืนค่าเป็น object ของข้อความ error
  const validate = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "โปรดใส่ชื่อของคุณ";
    }

    if (!email.trim()) {
      newErrors.email = "โปรดใส่อีเมลของคุณ";
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      newErrors.email = "รูปแบบอีเมลไม่ถูกต้อง";
    }

    if (!selectedMovie) {
      newErrors.movie = "กรุณาเลือกหนังที่คุณชอบ";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // กันไม่ให้หน้าเว็บรีโหลดตอนกดส่ง
    const newErrors = validate();
    setErrors(newErrors);

    // ไม่มี error เลย = ข้อมูลถูกต้อง ไปหน้าสรุปได้
    if (Object.keys(newErrors).length === 0) {
      setIsSubmitted(true);
    }
  };

  // ล้างค่าทุกช่องและ error (ใช้ทั้งปุ่มรีเซ็ต และปุ่มเริ่มใหม่ในหน้าสรุป)
  const resetForm = () => {
    setName("");
    setEmail("");
    setSelectedMovie("");
    setComment("");
    setErrors({});
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <SurveySummary
        name={name.trim()}
        email={email.trim()}
        movie={movies.find((movie) => movie.title === selectedMovie)}
        comment={comment.trim()}
        onRestart={resetForm}
      />
    );
  }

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

      <fieldset>
        <legend className="mb-2 font-medium text-gray-700">
          เลือกหนังที่คุณชอบ <span className="text-red-500">*</span>
        </legend>
        <div className="space-y-2">
          {movies.map((movie) => (
            <label
              key={movie.title}
              className="flex cursor-pointer items-start gap-3 rounded-lg border border-gray-200 p-3 hover:bg-gray-50 has-checked:border-blue-500 has-checked:bg-blue-50"
            >
              <input
                type="radio"
                name="movie"
                value={movie.title}
                checked={selectedMovie === movie.title}
                onChange={(event) => setSelectedMovie(event.target.value)}
                className="mt-1"
              />
              <span>
                <span className="block font-medium text-gray-900">
                  {movie.title} ({movie.year})
                </span>
                <span className="block text-sm text-gray-500">
                  Director: {movie.director}
                </span>
              </span>
            </label>
          ))}
        </div>
        {errors.movie && <p className="mt-1 text-sm text-red-500">{errors.movie}</p>}
      </fieldset>

      <div>
        <label htmlFor="comment" className="mb-1 block font-medium text-gray-700">
          ความคิดเห็นเกี่ยวกับหนัง
        </label>
        <textarea
          id="comment"
          rows={4}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={resetForm}
          className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700 hover:bg-gray-50"
        >
          รีเซ็ต
        </button>
        <button
          type="submit"
          className="flex-1 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          ส่งแบบสำรวจ
        </button>
      </div>
    </form>
  );
}
