import FieldError from "./FieldError";
import LabelText from "./LabelText";

const INPUT_CLASS =
  "w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none";

export default function TextField({
  id,
  label,
  value,
  onChange,
  error,
  required = false,
  type = "text",
  multiline = false,
  rows = 4,
}) {
  // props ที่ input และ textarea ใช้เหมือนกัน
  const fieldProps = {
    id,
    value,
    onChange: (event) => onChange(event.target.value),
    className: INPUT_CLASS,
  };

  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-medium text-gray-700">
        <LabelText text={label} required={required} />
      </label>
      {multiline ? <textarea rows={rows} {...fieldProps} /> : <input type={type} {...fieldProps} />}
      <FieldError message={error} />
    </div>
  );
}
