export default function Card({ title, children }) {
  return (
    <section className="mx-auto max-w-xl rounded-xl bg-white p-8 shadow-md">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">{title}</h1>
      {children}
    </section>
  );
}
