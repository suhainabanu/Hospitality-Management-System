import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Hotel, LockKeyhole } from "lucide-react";
import { login } from "../services/api";
export default function Login() {
  const [username, setUsername] = useState(""),
    [password, setPassword] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await login(username, password);
      nav("/");
    } catch {
      setError(
        "Login failed. Check your username and password, then try again.",
      );
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="grid min-h-screen place-items-center bg-[#f3f6fa] p-4">
      <form
        onSubmit={submit}
        className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-8 shadow-xl"
      >
        <div className="mb-8 flex items-center gap-3">
          <span className="rounded-xl bg-teal-brand p-3 text-white">
            <Hotel />
          </span>
          <div>
            <b className="text-xl">SOCIOSTAY</b>
            <p className="text-[10px] tracking-[.2em] text-slate-400">
              HOSPITALITY OS
            </p>
          </div>
        </div>
        <h1 className="text-2xl font-semibold">Welcome back</h1>
        <p className="mb-6 mt-1 text-sm text-slate-500">
          Sign in to manage your property workspace.
        </p>
        <label className="mb-4 block text-sm font-medium">
          Username
          <input
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-1.5 w-full rounded-xl border p-3 font-normal outline-none focus:border-teal-500"
          />
        </label>
        <label className="mb-5 block text-sm font-medium">
          Password
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full rounded-xl border p-3 font-normal outline-none focus:border-teal-500"
          />
        </label>
        {error && (
          <p className="mb-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">
            {error}
          </p>
        )}
        <button
          disabled={busy}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-brand p-3 font-semibold text-white disabled:opacity-60"
        >
          <LockKeyhole size={17} />
          {busy ? "Signing in..." : "Sign in"}
        </button>
        <p className="mt-5 text-center text-xs text-slate-400">
          Use the staff account created in Django Admin.
        </p>
      </form>
    </div>
  );
}
