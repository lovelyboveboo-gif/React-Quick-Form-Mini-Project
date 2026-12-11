import FieldError from "./FieldError";
import LabelText from "./LabelText";

// วงกลม radio: ขอบดำ พอเลือกแล้วมีจุดดำตรงกลาง (เงาสีขาวด้านในทำให้เห็นช่องว่างระหว่างขอบกับจุด)
const RADIO_CLASS =
  "mt-1 h-4 w-4 shrink-0 cursor-pointer appearance-none rounded-full border border-neutral-900 checked:bg-neutral-900 checked:shadow-[inset_0_0_0_2px_white] focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:outline-none";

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
        {options.map((option) => (
          <label
            key={option.value}
            className="flex items-start space-x-2 rounded-md p-2 transition-colors hover:bg-slate-100"
          >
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
