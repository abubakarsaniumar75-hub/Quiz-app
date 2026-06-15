import { useState } from "react";

function Login({ onLogin }) {
  const [name, setName] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;
    onLogin(trimmedName);
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6">
      <div className="mx-auto w-full max-w-md rounded-[36px] border border-slate-800 bg-slate-900/95 p-6 shadow-[0_30px_100px_-45px_rgba(99,102,241,0.4)] backdrop-blur sm:p-8">
        <div className="rounded-[28px] bg-violet-700/10 p-6 text-center text-slate-100 shadow-inner shadow-violet-800/10">
          <p className="text-xs uppercase tracking-[0.35em] text-violet-200">
            Login to continue
          </p>
          <h1 className="mt-4 text-3xl font-semibold">
            React Quiz Master
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Enter your name to unlock the quiz experience.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block text-sm font-medium text-slate-200">
            Name
            <input
              className="mt-3 w-full rounded-[28px] border border-slate-700 bg-slate-950 px-4 py-4 text-slate-100 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/25"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Type your name"
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-[28px] bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:opacity-95"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
