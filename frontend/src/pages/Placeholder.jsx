import { useLocation } from "react-router-dom";
export default function Placeholder() {
  const p = useLocation().pathname;
  const title = p.slice(1).replace(/^./, (c) => c.toUpperCase());
  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
        SOCIOSTAY workspace
      </p>
      <h1 className="mt-2 text-2xl font-semibold">{title}</h1>
      <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
        This screen is scaffolded. Its CRUD forms, filters, validation and API
        integration are planned for the next development iteration.
      </p>
    </section>
  );
}
