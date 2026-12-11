import { useState } from "react";
import { INITIAL_FORM_DATA } from "../constants/surveyForm";
import { hasErrors, validateSurvey } from "../utils/validation";

export function useSurveyForm() {
  // ข้อมูลที่ผู้ใช้กรอก: เปลี่ยนและรีเซ็ตพร้อมกัน จึงรวมเป็น object เดียว
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  // ผลการตรวจข้อมูล: คนละเรื่องกับข้อมูลที่กรอก จึงแยกไว้
  const [errors, setErrors] = useState({});
  // UI state: ตอนนี้แสดงหน้าสรุปหรือยัง
  const [isSubmitted, setIsSubmitted] = useState(false);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const submitForm = () => {
    const newErrors = validateSurvey(formData);
    setErrors(newErrors);

    if (!hasErrors(newErrors)) {
      setIsSubmitted(true);
    }
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    setIsSubmitted(false);
  };

  return { formData, errors, isSubmitted, updateField, submitForm, resetForm };
}
