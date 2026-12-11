export default function LabelText({ text, required = false }) {
  return (
    <>
      {text} {required && <span className="text-red-500">*</span>}
    </>
  );
}
