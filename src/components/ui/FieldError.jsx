// 🔀 Conditional Rendering: message มาจาก state errors (hooks/useSurveyForm.js)
// มี error → โชว์ข้อความสีแดง | ไม่มี → return null (ไม่โชว์อะไรเลย)
export default function FieldError({ message }) {
  if (!message) return null;

  return <p className="mt-1 text-sm text-red-500">{message}</p>;
}
