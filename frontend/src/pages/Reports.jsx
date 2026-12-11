import { useEffect, useState } from "react";
import { Download, FileBarChart } from "lucide-react";
import api from "../services/api";
export default function Reports() {
  const [data, setData] = useState(null),
    [error, setError] = useState("");
  useEffect(() => {
    api
      .get("/dashboard/summary/")
      .then((r) => setData(r.data))
      .catch(() => setError("Sign in to load report data."));
  }, []);
  const exportCsv = () => {
    if (!data) return;
    const rows = [
      ["Metric", "Value"],
      ["Properties", data.properties],
      ["Rooms", data.total_rooms],
      ["Available rooms", data.available_rooms],
      ["Occupied rooms", data.occupied_rooms],
      ["Guests", data.guests],
      ["Active reservations", data.active_reservations],
      ["Occupancy %", data.occupancy_percentage],
      ["Collected revenue", data.revenue],
      ["Arrivals today", data.today_arrivals],
      ["Departures today", data.today_departures],
    ];
    const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], {
      type: "text/csv",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sociostay-report.csv";
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[.18em] text-teal-700">
            SOCIOSTAY WORKSPACE
          </p>
          <h1 className="mt-2 text-3xl font-semibold">Reports</h1>
          <p className="mt-2 text-sm text-slate-500">
            Live operational summary from your database.
          </p>
        </div>
        <button
          onClick={exportCsv}
          disabled={!data}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-brand px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
        >
          <Download size={17} /> Export CSV
        </button>
      </div>
      {error && (
        <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
          {error}
        </p>
      )}
      {data && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[
            ["Properties", data.properties],
            ["Total rooms", data.total_rooms],
            ["Available rooms", data.available_rooms],
            ["Occupied rooms", data.occupied_rooms],
            ["Guests", data.guests],
            ["Active reservations", data.active_reservations],
            ["Occupancy", `${data.occupancy_percentage}%`],
            [
              "Collected revenue",
              `₹${Number(data.revenue).toLocaleString("en-IN")}`,
            ],
            ["Arrivals today", data.today_arrivals],
            ["Departures today", data.today_departures],
          ].map(([k, v]) => (
            <div
              key={k}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <div className="mb-3 flex items-center gap-2 text-slate-400">
                <FileBarChart size={16} />
                <span className="text-xs">{k}</span>
              </div>
              <b className="text-2xl">{v}</b>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
