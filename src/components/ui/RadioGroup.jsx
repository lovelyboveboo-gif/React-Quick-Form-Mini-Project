import FieldError from "./FieldError";
import LabelText from "./LabelText";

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
    <fieldset>
      <legend className="mb-2 font-medium text-gray-700">
        <LabelText text={label} required={required} />
      </legend>
      <div className="space-y-2">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex cursor-pointer items-start gap-3 rounded-lg border border-gray-200 p-3 hover:bg-gray-50 has-checked:border-blue-500 has-checked:bg-blue-50"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selectedValue === option.value}
              onChange={(event) => onChange(event.target.value)}
              className="mt-1"
            />
            <span>
              <span className="block font-medium text-gray-900">{option.label}</span>
              {option.description && (
                <span className="block text-sm text-gray-500">{option.description}</span>
              )}
            </span>
          </label>
        ))}
      </div>
      <FieldError message={error} />
    </fieldset>
  );
}
