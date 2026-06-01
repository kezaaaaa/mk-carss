import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navLink = (path, label) => {
    const active = location.pathname === path;
    return (
      <Link
        to={path}
        className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
          active
            ? 'bg-amber-500 text-slate-900'
            : 'text-slate-200 hover:bg-slate-700'
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-slate-900 text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-amber-400">MK CARS</p>
            <h1 className="text-lg font-bold sm:text-xl">Human Resource Management</h1>
            <p className="text-xs text-slate-400">HUYE District, Southern Province</p>
          </div>
          <nav className="flex flex-wrap items-center gap-2">
            {navLink('/', 'Dashboard')}
            {navLink('/employees', 'Employees')}
            {navLink('/reports', 'Reports')}
          </nav>
          <div className="flex items-center gap-3">
            <div className="text-right text-sm">
              <p className="font-medium">{user?.firstName} {user?.lastName}</p>
              <p className="text-slate-400">{user?.position}</p>
            </div>
            <button
              type="button"
              onClick={logout}
              className="rounded-lg border border-slate-600 px-3 py-2 text-sm hover:bg-slate-800"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">{children}</main>
      <footer className="border-t border-slate-200 bg-white py-4 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} MK CARS — Employee Management System
      </footer>
    </div>
  );
}
