// icon: component ไอคอนจาก lucide-react เช่น Film (ไม่ใส่ก็ได้)
export default function Card({ title, icon: Icon, children }) {
  return (
    <section className="w-full max-w-md rounded-lg border border-neutral-200 bg-white text-neutral-950 shadow-lg">
      <header className="bg-linear-to-r from-purple-700 to-indigo-600 p-6 text-white">
        <h1 className="flex items-center gap-2 text-2xl leading-none font-semibold tracking-tight">
          {Icon && <Icon className="h-6 w-6" />}
          {title}
        </h1>
      </header>
      {children}
    </section>
  );
}
