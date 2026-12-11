const VARIANT_CLASSES = {
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  secondary: "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50",
};

export default function Button({ variant = "primary", type = "button", onClick, children }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full flex-1 rounded-lg px-4 py-2 font-medium ${VARIANT_CLASSES[variant]}`}
    >
      {children}
    </button>
  );
}
