import { Link, NavLink, useLocation } from 'react-router';

import { AppRoutes } from '@/app/routes';
import { AzulejoStrip } from '@/components/AzulejoStrip';
import { useAuth } from '@/features/auth/AuthContext';

export function App() {
  const { isAuthenticated, isGuest, logout } = useAuth();
  // Search results belong to Bookings (that's where the search box lives).
  const onSearch = useLocation().pathname === '/search';

  return (
    <div className="min-h-screen">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-2 gap-y-3 px-4 py-4 sm:gap-x-4 sm:px-6">
          <Link to="/" className="mr-auto">
            <span className="font-display text-lg whitespace-nowrap text-azulejo-800 sm:text-xl">
              Tasca Tagarela
            </span>
            {isGuest ? (
              <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">
                Guest · read-only
              </span>
            ) : (
              <span className="ml-2 hidden text-sm text-azulejo-600 sm:inline">admin</span>
            )}
          </Link>
          {isAuthenticated && (
            <>
              <nav aria-label="Main" className="flex gap-1 text-sm">
                {[
                  { to: '/', label: 'Bookings', alsoActive: onSearch },
                  { to: '/calls', label: 'Calls', alsoActive: false },
                ].map(({ to, label, alsoActive }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end
                    className={({ isActive }) =>
                      `inline-flex h-11 items-center rounded-md px-2 sm:h-auto sm:px-3 sm:py-1.5 ${isActive || alsoActive ? 'bg-azulejo-50 font-medium text-azulejo-800' : 'text-stone-700 hover:bg-stone-100'}`
                    }
                  >
                    {label}
                  </NavLink>
                ))}
              </nav>
              <button
                type="button"
                onClick={logout}
                className="h-11 rounded-md border border-stone-300 bg-white px-2 text-sm hover:bg-stone-100 sm:h-auto sm:px-3 sm:py-1.5"
              >
                {isGuest ? 'Leave demo' : 'Log out'}
              </button>
            </>
          )}
        </div>
      </header>
      <AzulejoStrip />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <AppRoutes />
      </main>
    </div>
  );
}
