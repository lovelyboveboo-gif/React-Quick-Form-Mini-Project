// highlight: ทำให้ค่าเด่นขึ้น (ตัวหนา สีม่วง)
export default function SummaryItem({ label, children, highlight = false }) {
  const valueClass = highlight ? "font-medium text-purple-700" : "";

  return (
    <div className="grid grid-cols-3 gap-1">
      <dt className="text-sm font-medium text-gray-500">{label}:</dt>
      <dd className={`col-span-2 text-sm ${valueClass}`}>{children}</dd>
    </div>
  );
}
