const BASE_CLASS =
  "inline-flex h-10 items-center justify-center whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:outline-none [&_svg]:size-4 [&_svg]:shrink-0";

const VARIANT_CLASSES = {
  primary: "bg-neutral-900 text-neutral-50 hover:bg-neutral-900/90",
  outline: "border border-neutral-200 bg-white hover:bg-neutral-100 hover:text-neutral-900",
  gradient: "bg-linear-to-r from-purple-700 to-indigo-600 text-white",
};

// children ใส่ไอคอนคู่กับข้อความได้ เช่น <Button><Send />ส่ง</Button>
export default function Button({
  variant = "primary",
  type = "button",
  fullWidth = false,
  onClick,
  children,
}) {
  const widthClass = fullWidth ? "w-full gap-2" : "gap-1";

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${BASE_CLASS} ${VARIANT_CLASSES[variant]} ${widthClass}`}
    >
      {children}
    </button>
  );
}
