import Quiz from "./components/Quiz";
import Login from "./components/Login";
import ThemeToggle from "./components/ThemeToggle";
import {
  AuthProvider,
  useAuth,
} from "./context/AuthContext";
import {
  ThemeProvider,
  useTheme,
} from "./context/ThemeContext";

function AppContent({ onLogout }) {
  const { theme } = useTheme();
  const { user } = useAuth();

  return (
    <div
      className={`min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100`}
      style={{
        backgroundImage:
          "radial-gradient(circle at top left, rgba(168,85,247,0.15), transparent 22%), radial-gradient(circle at top right, rgba(79,70,229,0.12), transparent 18%)",
      }}
    >
      <div className="mx-auto w-full max-w-md px-4 py-8 sm:px-6">
        <div className="rounded-[34px] border border-slate-200 bg-white/95 p-6 shadow-[0_30px_80px_-45px_rgba(59,130,246,0.4)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-[0_30px_80px_-45px_rgba(99,102,241,0.4)] sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-violet-600">
                Quiz Master
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">
                Welcome back, {user}
              </h1>
            </div>

            <div className="flex flex-col gap-3 sm:items-end">
              <ThemeToggle />
              <button
                onClick={onLogout}
                className="rounded-full bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                Logout
              </button>
            </div>
          </div>

          <div className="mt-8">
            <Quiz />
          </div>
        </div>
      </div>
    </div>
  );
}

function AppInner() {
  const { isLoggedIn, login, logout } = useAuth();

  if (!isLoggedIn) {
    return <Login onLogin={login} />;
  }

  return <AppContent onLogout={logout} />;
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppInner />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;