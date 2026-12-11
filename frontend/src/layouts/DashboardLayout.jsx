import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  BedDouble,
  Users,
  CalendarDays,
  CreditCard,
  BarChart3,
  Bell,
  Hotel,
  LogOut,
  LogIn,
} from "lucide-react";
const links = [
  ["Dashboard", "/", LayoutDashboard],
  ["Properties", "/properties", Building2],
  ["Rooms", "/rooms", BedDouble],
  ["Guests", "/guests", Users],
  ["Reservations", "/reservations", CalendarDays],
  ["Payments", "/payments", CreditCard],
  ["Reports", "/reports", BarChart3],
];
export default function DashboardLayout() {
  const nav = useNavigate(),
    signed = !!localStorage.getItem("sociostay_access");
  const logout = () => {
    localStorage.removeItem("sociostay_access");
    localStorage.removeItem("sociostay_refresh");
    nav("/login");
  };
  return (
    <div className="min-h-screen md:flex">
      <aside className="bg-[#111b2e] text-white md:fixed md:inset-y-0 md:w-64">
        <div className="flex items-center gap-3 border-b border-white/10 px-6 py-6">
          <span className="rounded-xl bg-teal-brand p-2">
            <Hotel />
          </span>
          <div>
            <b className="tracking-wide">SOCIOSTAY</b>
            <p className="text-[10px] tracking-[.2em] text-slate-400">
              HOSPITALITY OS
            </p>
          </div>
        </div>
        <p className="px-5 pt-7 text-[10px] uppercase tracking-widest text-slate-500">
          Workspace
        </p>
        <nav className="flex gap-1 overflow-x-auto p-3 md:flex-col">
          {links.map(([n, p, I]) => (
            <NavLink
              key={p}
              to={p}
              end={p === "/"}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-sm ${isActive ? "bg-teal-brand text-white" : "text-slate-300 hover:bg-white/5"}`
              }
            >
              <I size={18} />
              {n}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center justify-between p-4 text-xs text-slate-500">
          <span>Hospitality workspace</span>
          {signed ? (
            <button
              onClick={logout}
              title="Sign out"
              className="rounded-lg p-2 text-slate-300 hover:bg-white/10"
            >
              <LogOut size={16} />
            </button>
          ) : (
            <button
              onClick={() => nav("/login")}
              title="Sign in"
              className="rounded-lg p-2 text-slate-300 hover:bg-white/10"
            >
              <LogIn size={16} />
            </button>
          )}
        </div>
      </aside>
      <main className="min-w-0 flex-1 md:ml-64">
        <header className="sticky top-0 z-10 flex h-[72px] items-center justify-between border-b bg-white/90 px-6 backdrop-blur">
          <div>
            <p className="text-xs text-slate-400">Hospitality management</p>
            <b className="text-slate-800">Property overview</b>
          </div>
          <div className="flex items-center gap-4">
            <Bell size={18} className="text-slate-500" />
            <span className="grid h-9 w-9 place-items-center rounded-full bg-teal-50 text-sm font-semibold text-teal-800">
              SB
            </span>
          </div>
        </header>
        <div className="p-5 md:p-9">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
