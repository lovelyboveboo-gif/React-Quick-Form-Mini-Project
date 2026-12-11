import FieldError from "./FieldError";
import LabelText from "./LabelText";

const BASE_INPUT_CLASS =
  "flex w-full rounded-md border bg-white px-3 py-2 text-base placeholder:text-neutral-500 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none md:text-sm";
const NORMAL_INPUT_CLASS = "border-neutral-200 focus-visible:ring-neutral-950";
const ERROR_INPUT_CLASS = "border-red-500 focus-visible:ring-red-500";

export default function TextField({
  id,
  label,
  value,
  onChange,
  error,
  placeholder,
  required = false,
  type = "text",
  multiline = false,
  rows = 4,
}) {
  const stateClass = error ? ERROR_INPUT_CLASS : NORMAL_INPUT_CLASS;

  // props ที่ input และ textarea ใช้เหมือนกัน
  // 🎛️ Controlled Input = ช่องกรอกที่ state เป็นคนคุม
  //   value    → ข้อความในช่องตรงกับ state เสมอ
  //   onChange → พิมพ์แล้ว ส่งข้อความใหม่ขึ้นไปเปลี่ยน state (updateField ใน hooks/useSurveyForm.js)
  //   event.target.value = ข้อความทั้งหมดในช่องตอนนี้
  const fieldProps = {
    id,
    value,
    placeholder,
    onChange: (event) => onChange(event.target.value),
  };

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium">
        <LabelText text={label} required={required} />
      </label>
      {multiline ? (
        <textarea
          rows={rows}
          className={`${BASE_INPUT_CLASS} ${stateClass} min-h-20`}
          {...fieldProps}
        />
      ) : (
        <input type={type} className={`${BASE_INPUT_CLASS} ${stateClass} h-10`} {...fieldProps} />
      )}
      <FieldError message={error} />
    </div>
  );
}
