import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const navLinkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-emerald-50 text-emerald-700' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
  }`;

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="text-xl font-bold text-slate-950">
            Campus Guide
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          {isAuthenticated && (
            <>
              <NavLink to="/businesses" className={navLinkClass}>
                Listings
              </NavLink>
              <NavLink to="/top-rated" className={navLinkClass}>
                Top Rated
              </NavLink>
              {user?.role === 'owner' && (
                <NavLink to="/owner/dashboard" className={navLinkClass}>
                  Owner Dashboard
                </NavLink>
              )}
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:border-emerald-500 hover:text-emerald-700"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-md bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800"
              >
                Register as Owner/Student
              </Link>
            </>
          ) : (
            <>
              <span className="text-sm font-medium text-slate-700">{user.name}</span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
