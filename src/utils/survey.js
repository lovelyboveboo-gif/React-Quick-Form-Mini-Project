import { findMovieByTitle } from "./movie";

// แปลงข้อมูลในฟอร์มเป็นข้อมูลของหน้าสรุป: ตัดช่องว่างหัวท้าย และหาข้อมูลหนังแบบเต็ม
export function toSurveySummary(formData, movies) {
  return {
    name: formData.name.trim(),
    email: formData.email.trim(),
    movie: findMovieByTitle(movies, formData.movie),
    comment: formData.comment.trim(),
  };
}
