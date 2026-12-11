import { useEffect, useState } from "react";
import {
  BedDouble,
  DoorOpen,
  Users,
  CalendarCheck,
  Building2,
  Wallet,
  LogIn,
  CalendarClock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import StatCard from "../components/StatCard";
export default function Dashboard() {
  const [s, setS] = useState(null),
    [notice, setNotice] = useState("");
  const nav = useNavigate();
  useEffect(() => {
    api
      .get("/dashboard/summary/")
      .then((r) => setS(r.data))
      .catch(() =>
        setNotice(
          "Sign in with a valid account to load live property information.",
        ),
      );
  }, []);
  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">OVERVIEW</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">
            Good day, Manager
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Here is what is happening across your hospitality workspace.
          </p>
        </div>
        {!localStorage.getItem("sociostay_access") && (
          <button
            onClick={() => nav("/login")}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-brand px-4 py-3 text-sm font-semibold text-white"
          >
            <LogIn size={16} /> Sign in
          </button>
        )}
      </div>
      {notice && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          {notice}
        </p>
      )}
      {s && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Total rooms"
              value={s.total_rooms}
              hint="Registered inventory"
              icon={BedDouble}
            />
            <StatCard
              label="Available rooms"
              value={s.available_rooms}
              hint="Ready for booking"
              icon={DoorOpen}
            />
            <StatCard
              label="Occupied rooms"
              value={s.occupied_rooms}
              hint="Currently occupied"
              icon={Users}
            />
            <StatCard
              label="Active reservations"
              value={s.active_reservations}
              hint="Upcoming and current stays"
              icon={CalendarCheck}
            />
          </div>
          <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
            <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <h2 className="font-semibold">Reservation activity</h2>
              <p className="mt-1 text-xs text-slate-400">
                Latest reservations recorded in your database
              </p>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-xs uppercase text-slate-400">
                    <tr>
                      <th className="pb-3">Guest</th>
                      <th className="pb-3">Room</th>
                      <th className="pb-3">Check-in</th>
                      <th className="pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {(s.recent_reservations || []).map((r) => (
                      <tr key={r.id}>
                        <td className="py-3 font-medium">
                          {r.guest__full_name}
                        </td>
                        <td className="py-3">{r.room__room_number}</td>
                        <td className="py-3">{r.check_in}</td>
                        <td className="py-3">
                          <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs text-teal-700">
                            {r.status.replaceAll("_", " ")}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {!s.recent_reservations?.length && (
                  <p className="py-8 text-center text-sm text-slate-400">
                    No reservations yet. Add a reservation to see activity here.
                  </p>
                )}
              </div>
            </section>
            <section className="space-y-4">
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <h2 className="font-semibold">Occupancy rate</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Based on rooms marked occupied
                </p>
                <div className="flex h-44 items-center justify-center">
                  <div
                    className="grid h-36 w-36 place-items-center rounded-full"
                    style={{
                      background: `conic-gradient(#0f9f8f ${s.occupancy_percentage}%,#e9eef3 0)`,
                    }}
                  >
                    <div className="grid h-28 w-28 place-items-center rounded-full bg-white text-center">
                      <div>
                        <b className="text-3xl">{s.occupancy_percentage}%</b>
                        <p className="text-xs text-slate-400">Occupied</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                  <Building2 className="mb-3 text-teal-700" />
                  <p className="text-xs text-slate-400">Properties</p>
                  <b className="text-2xl">{s.properties}</b>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                  <Users className="mb-3 text-teal-700" />
                  <p className="text-xs text-slate-400">Guests</p>
                  <b className="text-2xl">{s.guests}</b>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                  <Wallet className="mb-3 text-teal-700" />
                  <p className="text-xs text-slate-400">Collected revenue</p>
                  <b className="text-xl">
                    ₹{Number(s.revenue).toLocaleString("en-IN")}
                  </b>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                  <CalendarClock className="mb-3 text-teal-700" />
                  <p className="text-xs text-slate-400">Today's arrivals</p>
                  <b className="text-2xl">{s.today_arrivals}</b>
                  <p className="mt-1 text-xs text-slate-400">
                    Departures: {s.today_departures}
                  </p>
                </div>
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
