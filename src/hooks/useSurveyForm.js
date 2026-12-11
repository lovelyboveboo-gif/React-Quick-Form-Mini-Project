import { useState } from "react";
import { INITIAL_FORM_DATA } from "../constants/surveyForm";
import { hasErrors, validateSurvey } from "../utils/validation";

// 🧠 STATE ของทั้งแอปอยู่ที่ไฟล์นี้ที่เดียว
// State = ความจำของแอป (เหมือนกระดานไวท์บอร์ด)
// พอ state เปลี่ยน React จะวาดหน้าจอใหม่ให้เอง
// เขียนแบบนี้: const [ค่าตอนนี้, ฟังก์ชันเปลี่ยนค่า] = useState(ค่าเริ่มต้น);
//
// state ถูกส่งต่อไปที่ App.jsx → แล้วส่งลงไปให้หน้าจอทาง props
export function useSurveyForm() {
  // 📝 กระดานที่ 1: ผู้ใช้กรอกอะไรไปแล้ว { name, email, movie, comment }
  // รวม 4 ช่องเป็น object เดียว เพราะเปลี่ยนและรีเซ็ตพร้อมกัน
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  // 📝 กระดานที่ 2: ช่องไหนกรอกผิด เช่น { email: "รูปแบบอีเมลไม่ถูกต้อง" }
  // แยกจาก formData เพราะเปลี่ยนคนละจังหวะ (เปลี่ยนตอนกดส่งเท่านั้น)
  const [errors, setErrors] = useState({});

  // 📝 กระดานที่ 3: ส่งแล้วหรือยัง → false = โชว์ฟอร์ม, true = โชว์หน้าสรุป
  // (ดูการสลับหน้าได้ที่ App.jsx)
  const [isSubmitted, setIsSubmitted] = useState(false);

  // ✏️ จังหวะที่ 1: พิมพ์ / เลือกหนัง → เปลี่ยนแค่ 1 ช่องใน formData
  // ...prev = คัดลอกค่าเดิมทุกช่อง, [field]: value = ทับเฉพาะช่องที่เปลี่ยน
  // ต้องสร้าง object ใหม่เสมอ ถ้าแก้ของเดิมตรงๆ React จะไม่รู้ว่าเปลี่ยน
  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // 📨 จังหวะที่ 2: กดส่ง → ตรวจข้อมูล (ฟังก์ชันตรวจอยู่ที่ utils/validation.js)
  const submitForm = () => {
    const newErrors = validateSurvey(formData);
    setErrors(newErrors); // ผิดตรงไหน → หน้าจอขึ้นข้อความสีแดง

    // ใช้ newErrors ไม่ใช้ errors เพราะ setErrors ไม่ได้เปลี่ยนค่าทันที
    // (errors ตรงนี้ยังเป็นค่าเก่าของรอบก่อน)
    if (!hasErrors(newErrors)) {
      setIsSubmitted(true); // ไม่มี error → ไปหน้าสรุป
    }
  };

  // 🔄 จังหวะที่ 3: รีเซ็ต / ทำใหม่ → ลบกระดานทุกแผ่นกลับเป็นค่าเริ่มต้น
  const resetForm = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    setIsSubmitted(false);
  };

  return { formData, errors, isSubmitted, updateField, submitForm, resetForm };
}
