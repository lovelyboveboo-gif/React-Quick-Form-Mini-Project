import { VALIDATION_MESSAGES } from "../constants/validationMessages";

// รูปแบบอีเมล: ข้อความ@ข้อความ.ข้อความ และห้ามมีช่องว่าง
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// แต่ละฟังก์ชันตรวจแค่ช่องเดียว: คืนข้อความ error ถ้าผิด หรือ "" ถ้าถูก

export function validateName(name) {
  return name.trim() ? "" : VALIDATION_MESSAGES.nameRequired;
}

export function validateEmail(email) {
  const trimmedEmail = email.trim();

  if (!trimmedEmail) return VALIDATION_MESSAGES.emailRequired;
  if (!EMAIL_PATTERN.test(trimmedEmail)) return VALIDATION_MESSAGES.emailInvalid;
  return "";
}

export function validateMovie(movie) {
  return movie ? "" : VALIDATION_MESSAGES.movieRequired;
}

// ตรวจทั้งฟอร์ม แล้วคืนเฉพาะช่องที่มี error เช่น { name: "โปรดใส่ชื่อของคุณ" }
export function validateSurvey({ name, email, movie }) {
  const results = {
    name: validateName(name),
    email: validateEmail(email),
    movie: validateMovie(movie),
  };

  return Object.fromEntries(
    Object.entries(results).filter(([, message]) => message),
  );
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
