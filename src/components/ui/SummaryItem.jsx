export default function SummaryItem({ label, children }) {
  return (
    <div>
      <dt className="text-sm text-gray-500">{label}</dt>
      <dd className="whitespace-pre-line font-medium text-gray-900">{children}</dd>
    </div>
  );
}
