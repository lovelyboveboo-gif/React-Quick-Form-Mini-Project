import FieldError from "./FieldError";
import LabelText from "./LabelText";

// วงกลม radio: ขอบดำ พอเลือกแล้วมีจุดดำตรงกลาง (เงาสีขาวด้านในทำให้เห็นช่องว่างระหว่างขอบกับจุด)
const RADIO_CLASS =
  "mt-1 h-4 w-4 shrink-0 cursor-pointer appearance-none rounded-full border border-neutral-900 checked:bg-neutral-900 checked:shadow-[inset_0_0_0_2px_white] focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:outline-none";

// 📋 RENDERING LISTS ขั้นที่ 2 จาก 2: แปลงตัวเลือก → radio บนหน้าจอ
// ขั้นที่ 1 (แปลงข้อมูลหนังเป็นตัวเลือก) อยู่ที่ components/survey/MovieList.jsx
// options: [{ value, label, description }]
export default function RadioGroup({
  name,
  label,
  options,
  selectedValue,
  onChange,
  error,
  required = false,
}) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium">
        <LabelText text={label} required={required} />
      </legend>
      <div className={`grid gap-2 ${error ? "rounded-md border border-red-500 p-3" : ""}`}>
        {/* .map() = ตัวเลือกแต่ละอัน → สร้าง 1 แถวบนหน้าจอ (6 ตัวเลือก = 6 แถว) */}
        {options.map((option) => (
          <label
            // key = ป้ายชื่อของแต่ละแถว ต้องไม่ซ้ำกัน ช่วยให้ React รู้ว่าแถวไหนคือแถวไหน
            // ใส่ที่ตัวนอกสุดของสิ่งที่ .map() คืนออกมา (ใช้ชื่อหนัง เพราะไม่ซ้ำกัน)
            key={option.value}
            className="flex items-start space-x-2 rounded-md p-2 transition-colors hover:bg-slate-100"
          >
            {/* 🔘 radio ทำงานคู่กับ state:
                type="radio" → ปุ่มเลือกได้ 1 อัน
                name         → ทุกอันชื่อเดียวกัน = กลุ่มเดียวกัน เลือกได้แค่ 1
                value        → ค่าของอันนี้ เช่น "Avatar"
                checked      → ติ๊กไหม? = ค่าของอันนี้ตรงกับ state หรือเปล่า
                onChange     → กดแล้ว ส่งค่าของอันนี้ขึ้นไปเปลี่ยน state */}
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selectedValue === option.value}
              onChange={(event) => onChange(event.target.value)}
              className={RADIO_CLASS}
            />
            <span className="grid gap-1">
              <span className="cursor-pointer text-sm leading-none font-medium">
                {option.label}
              </span>
              {option.description && (
                <span className="text-sm text-neutral-500">{option.description}</span>
              )}
            </span>
          </label>
        ))}
      </div>
      <FieldError message={error} />
    </fieldset>
  );
}
