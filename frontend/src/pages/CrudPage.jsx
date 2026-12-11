import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  RefreshCw,
  Pencil,
  Trash2,
  X,
  Check,
} from "lucide-react";
import api from "../services/api";
const configs = {
  properties: {
    title: "Properties",
    desc: "Manage your hospitality locations and property details.",
    endpoint: "/properties/",
    fields: [
      ["name", "Property name", "text", true],
      ["address", "Street address", "textarea", true],
      ["city", "City", "text", true],
      ["phone", "Phone", "text"],
      ["email", "Email", "email"],
      ["is_active", "Active", "boolean"],
    ],
  },
  rooms: {
    title: "Rooms",
    desc: "Maintain room inventory, categories, rates and availability.",
    endpoint: "/rooms/",
    fields: [
      ["property", "Property", "select", "/properties/"],
      ["category", "Room category", "select", "/categories/"],
      ["room_number", "Room number", "text", true],
      ["floor", "Floor", "number"],
      ["capacity", "Guest capacity", "number"],
      ["tariff", "Nightly tariff", "number"],
      [
        "status",
        "Status",
        "select",
        ["AVAILABLE", "OCCUPIED", "MAINTENANCE", "INACTIVE"],
      ],
    ],
  },
  guests: {
    title: "Guests",
    desc: "Keep guest contact information and stay notes in one place.",
    endpoint: "/guests/",
    fields: [
      ["full_name", "Full name", "text", true],
      ["email", "Email", "email"],
      ["phone", "Phone", "text", true],
      ["address", "Address", "textarea"],
      ["notes", "Notes", "textarea"],
    ],
  },
  reservations: {
    title: "Reservations",
    desc: "Create and track guest stays with room-date conflict validation.",
    endpoint: "/reservations/",
    fields: [
      ["guest", "Guest", "select", "/guests/"],
      ["room", "Room", "select", "/rooms/"],
      ["check_in", "Check-in", "date", true],
      ["check_out", "Check-out", "date", true],
      [
        "status",
        "Status",
        "select",
        ["PENDING", "CONFIRMED", "CHECKED_IN", "CHECKED_OUT", "CANCELLED"],
      ],
      ["total_amount", "Total amount", "number"],
      ["special_requests", "Special requests", "textarea"],
    ],
  },
  payments: {
    title: "Payments",
    desc: "Record payments against reservations and track collection status.",
    endpoint: "/payments/",
    fields: [
      ["reservation", "Reservation", "select", "/reservations/"],
      ["amount", "Amount", "number", true],
      ["method", "Payment method", "select", ["CASH", "CARD", "UPI", "BANK"]],
      ["status", "Payment status", "select", ["PENDING", "PAID", "REFUNDED"]],
      ["transaction_reference", "Transaction reference", "text"],
    ],
  },
};
const label = (v) =>
  String(v ?? "—")
    .replaceAll("_", " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
export default function CrudPage({ type }) {
  const cfg = configs[type];
  const [rows, setRows] = useState([]),
    [options, setOptions] = useState({}),
    [loading, setLoading] = useState(true),
    [query, setQuery] = useState(""),
    [open, setOpen] = useState(false),
    [edit, setEdit] = useState(null),
    [form, setForm] = useState({}),
    [error, setError] = useState(""),
    [categoryOpen, setCategoryOpen] = useState(false),
    [categoryForm, setCategoryForm] = useState({
      name: "",
      description: "",
      base_price: "",
      default_capacity: "2",
    }),
    [categoryError, setCategoryError] = useState(""),
    [categorySaving, setCategorySaving] = useState(false);
  const load = async () => {
    setLoading(true);
    try {
      const r = await api.get(cfg.endpoint);
      setRows(r.data.results || r.data);
    } catch (e) {
      setError(
        e.response?.data?.detail ||
          "Could not load records. Sign in first and ensure the backend is running.",
      );
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
    cfg.fields.forEach(async (f) => {
      if (f[2] === "select" && typeof f[3] === "string") {
        try {
          const r = await api.get(f[3]);
          setOptions((o) => ({ ...o, [f[0]]: r.data.results || r.data }));
        } catch {}
      }
    });
  }, [type]);
  const visible = useMemo(
    () =>
      rows.filter((r) =>
        JSON.stringify(r).toLowerCase().includes(query.toLowerCase()),
      ),
    [rows, query],
  );
  const start = (row = null) => {
    setEdit(row);
    const initial = {};
    cfg.fields.forEach(
      (f) => (initial[f[0]] = row?.[f[0]] ?? (f[2] === "boolean" ? true : "")),
    );
    setForm(initial);
    setError("");
    setOpen(true);
  };
  const save = async (e) => {
    e.preventDefault();
    setError("");
    const payload = { ...form };
    cfg.fields.forEach((f) => {
      if (f[2] === "number" && payload[f[0]] !== "")
        payload[f[0]] = Number(payload[f[0]]);
      if (f[2] === "boolean") payload[f[0]] = !!payload[f[0]];
    });
    try {
      if (edit) await api.patch(cfg.endpoint + edit.id + "/", payload);
      else await api.post(cfg.endpoint, payload);
      setOpen(false);
      await load();
    } catch (e) {
      const d = e.response?.data;
      setError(
        typeof d === "string"
          ? d
          : Object.entries(d || {})
              .map(
                ([k, v]) =>
                  `${label(k)}: ${Array.isArray(v) ? v.join(", ") : JSON.stringify(v)}`,
              )
              .join(" | ") || "Unable to save. Check required fields.",
      );
    }
  };
  const saveCategory = async (e) => {
    e.preventDefault();
    setCategoryError("");
    setCategorySaving(true);
    try {
      const r = await api.post("/categories/", {
        ...categoryForm,
        base_price: Number(categoryForm.base_price),
        default_capacity: Number(categoryForm.default_capacity),
      });
      setOptions((o) => ({ ...o, category: [...(o.category || []), r.data] }));
      setForm((v) => ({ ...v, category: r.data.id }));
      setCategoryOpen(false);
      setCategoryForm({
        name: "",
        description: "",
        base_price: "",
        default_capacity: "2",
      });
    } catch (e) {
      const d = e.response?.data;
      setCategoryError(
        typeof d === "string"
          ? d
          : Object.entries(d || {})
              .map(
                ([k, v]) =>
                  `${label(k)}: ${Array.isArray(v) ? v.join(", ") : JSON.stringify(v)}`,
              )
              .join(" | ") ||
              "Unable to add category. Check the details and try again.",
      );
    } finally {
      setCategorySaving(false);
    }
  };
  const remove = async (row) => {
    if (
      !confirm(
        `Delete this ${cfg.title.toLowerCase().slice(0, -1)}? This cannot be undone.`,
      )
    )
      return;
    try {
      await api.delete(cfg.endpoint + row.id + "/");
      await load();
    } catch (e) {
      setError("Delete failed. This record may be linked to another record.");
    }
  };
  const display = (row, f) => {
    const v = row[f[0]];
    if (f[2] === "boolean") return v ? "Active" : "Inactive";
    if (f[2] === "select" && typeof f[3] === "string") {
      const list = options[f[0]] || [];
      const found = list.find((x) => x.id === v);
      return found
        ? found.name || found.full_name || found.room_number || `#${found.id}`
        : v;
    }
    return v ?? "—";
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[.18em] text-teal-700">
            SOCIOSTAY WORKSPACE
          </p>
          <h1 className="mt-2 text-3xl font-semibold">{cfg.title}</h1>
          <p className="mt-2 text-sm text-slate-500">{cfg.desc}</p>
        </div>
        <button
          onClick={() => start()}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-brand px-4 py-3 text-sm font-semibold text-white shadow-sm"
        >
          <Plus size={17} /> Add {cfg.title.slice(0, -1)}
        </button>
      </div>
      {error && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          {error}
        </div>
      )}
      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
          <div className="relative min-w-[220px] flex-1">
            <Search
              className="absolute left-3 top-3 text-slate-400"
              size={16}
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${cfg.title.toLowerCase()}...`}
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-teal-500"
            />
          </div>
          <button
            onClick={load}
            className="rounded-lg border p-2.5 text-slate-500 hover:bg-slate-50"
            title="Refresh"
          >
            <RefreshCw size={17} />
          </button>
          <span className="text-xs text-slate-400">
            {visible.length} records
          </span>
        </div>
        {loading ? (
          <p className="p-8 text-center text-sm text-slate-400">
            Loading records...
          </p>
        ) : visible.length === 0 ? (
          <div className="p-12 text-center">
            <p className="font-medium text-slate-700">
              No {cfg.title.toLowerCase()} found
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Add your first record to get started.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">#</th>
                  {cfg.fields.slice(0, 5).map((f) => (
                    <th key={f[0]} className="whitespace-nowrap px-5 py-3">
                      {f[1]}
                    </th>
                  ))}
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visible.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4 text-slate-400">{row.id}</td>
                    {cfg.fields.slice(0, 5).map((f) => (
                      <td
                        key={f[0]}
                        className="max-w-[230px] truncate px-5 py-4 text-slate-700"
                      >
                        {display(row, f)}
                      </td>
                    ))}
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => start(row)}
                          className="rounded-lg p-2 text-slate-500 hover:bg-teal-50 hover:text-teal-700"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => remove(row)}
                          className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      {open && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-slate-950/50 p-4">
          <form
            onSubmit={save}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <div className="sticky top-0 flex items-center justify-between border-b bg-white px-6 py-4">
              <div>
                <h2 className="text-lg font-semibold">
                  {edit ? "Edit" : "Add"} {cfg.title.slice(0, -1)}
                </h2>
                <p className="text-xs text-slate-400">
                  Enter the details below.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>
            <div className="grid gap-4 p-6 sm:grid-cols-2">
              {cfg.fields.map((f) =>
                f[0] === "category" && type === "rooms" ? (
                  <div key={f[0]}>
                    <label
                      htmlFor="room-category"
                      className="block text-sm font-medium text-slate-700"
                    >
                      {f[1]}
                    </label>
                    <select
                      id="room-category"
                      required
                      value={form[f[0]]}
                      onChange={(e) =>
                        setForm((v) => ({ ...v, [f[0]]: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal outline-none focus:border-teal-500"
                    >
                      <option value="">Choose...</option>
                      {(options[f[0]] || []).map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.name || `#${o.id}`}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        setCategoryForm({
                          name: "",
                          description: "",
                          base_price: "",
                          default_capacity: "2",
                        });
                        setCategoryError("");
                        setCategoryOpen(true);
                      }}
                      className="mt-2 inline-flex items-center gap-1 rounded-lg border border-teal-100 px-2.5 py-1.5 text-xs font-semibold text-teal-700 hover:bg-teal-50"
                    >
                      <Plus size={14} /> Add category
                    </button>
                  </div>
                ) : (
                  <label
                    key={f[0]}
                    className={`block text-sm font-medium text-slate-700 ${f[2] === "textarea" ? "sm:col-span-2" : ""}`}
                  >
                    {f[1]}
                    {f[2] === "boolean" ? (
                      <input
                        type="checkbox"
                        checked={!!form[f[0]]}
                        onChange={(e) =>
                          setForm((v) => ({ ...v, [f[0]]: e.target.checked }))
                        }
                        className="ml-3 accent-teal-600"
                      />
                    ) : f[2] === "select" ? (
                      <select
                        required
                        value={form[f[0]]}
                        onChange={(e) =>
                          setForm((v) => ({ ...v, [f[0]]: e.target.value }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal outline-none focus:border-teal-500"
                      >
                        <option value="">Choose...</option>
                        {(typeof f[3] === "string"
                          ? (options[f[0]] || []).map((o) => ({
                              value: o.id,
                              label:
                                o.name ||
                                o.full_name ||
                                o.room_number ||
                                `#${o.id}`,
                            }))
                          : f[3].map((o) => ({ value: o, label: label(o) }))
                        ).map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    ) : f[2] === "textarea" ? (
                      <textarea
                        value={form[f[0]]}
                        onChange={(e) =>
                          setForm((v) => ({ ...v, [f[0]]: e.target.value }))
                        }
                        rows={3}
                        className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-teal-500"
                      />
                    ) : (
                      <input
                        required={f[3] === true}
                        type={f[2]}
                        min={f[2] === "number" ? 0 : undefined}
                        step={f[2] === "number" ? "0.01" : undefined}
                        value={form[f[0]]}
                        onChange={(e) =>
                          setForm((v) => ({ ...v, [f[0]]: e.target.value }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-teal-500"
                      />
                    )}
                  </label>
                ),
              )}
            </div>
            {error && (
              <p className="mx-6 mb-3 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">
                {error}
              </p>
            )}
            <div className="flex justify-end gap-3 border-t bg-slate-50 px-6 py-4">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg border bg-white px-4 py-2.5 text-sm"
              >
                Cancel
              </button>
              <button className="inline-flex items-center gap-2 rounded-lg bg-teal-brand px-5 py-2.5 text-sm font-semibold text-white">
                <Check size={16} /> Save record
              </button>
            </div>
          </form>
        </div>
      )}
      {categoryOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/50 p-4">
          <form
            onSubmit={saveCategory}
            className="w-full max-w-md rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b px-6 py-4">
              <div>
                <h2 className="text-lg font-semibold">Add room category</h2>
                <p className="text-xs text-slate-400">
                  Create a category for this room.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCategoryOpen(false)}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>
            <div className="grid gap-4 p-6">
              <label className="text-sm font-medium text-slate-700">
                Category name
                <input
                  required
                  maxLength={80}
                  value={categoryForm.name}
                  onChange={(e) =>
                    setCategoryForm((v) => ({ ...v, name: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-teal-500"
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Description
                <textarea
                  value={categoryForm.description}
                  onChange={(e) =>
                    setCategoryForm((v) => ({
                      ...v,
                      description: e.target.value,
                    }))
                  }
                  rows={2}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-teal-500"
                />
              </label>
              <div className="grid grid-cols-2 gap-4">
                <label className="text-sm font-medium text-slate-700">
                  Base price
                  <input
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    value={categoryForm.base_price}
                    onChange={(e) =>
                      setCategoryForm((v) => ({
                        ...v,
                        base_price: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-teal-500"
                  />
                </label>
                <label className="text-sm font-medium text-slate-700">
                  Default capacity
                  <input
                    required
                    type="number"
                    min="1"
                    value={categoryForm.default_capacity}
                    onChange={(e) =>
                      setCategoryForm((v) => ({
                        ...v,
                        default_capacity: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-teal-500"
                  />
                </label>
              </div>
            </div>
            {categoryError && (
              <p className="mx-6 mb-3 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">
                {categoryError}
              </p>
            )}
            <div className="flex justify-end gap-3 border-t bg-slate-50 px-6 py-4">
              <button
                type="button"
                onClick={() => setCategoryOpen(false)}
                className="rounded-lg border bg-white px-4 py-2.5 text-sm"
              >
                Cancel
              </button>
              <button
                disabled={categorySaving}
                className="inline-flex items-center gap-2 rounded-lg bg-teal-brand px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
              >
                <Check size={16} />
                {categorySaving ? "Saving..." : "Save category"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
