import { useEffect, useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router';

import { useAuth } from '@/features/auth/AuthContext';

/**
 * Search bookings by name or phone (guests: name only). Lives in the Bookings
 * toolbar and on the results page, since it only searches bookings.
 */
export function SearchBox({ className = '' }: { className?: string }) {
  const { isGuest } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // On the search page, show what was searched so it can be changed; elsewhere, empty.
  const searched =
    location.pathname === '/search' ? (new URLSearchParams(location.search).get('q') ?? '') : '';
  const [query, setQuery] = useState(searched);
  useEffect(() => setQuery(searched), [searched]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={className}>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={isGuest ? 'Search by name' : 'Search name or phone'}
        aria-label={isGuest ? 'Search bookings by name' : 'Search bookings by name or phone'}
        className="h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-sm sm:h-auto sm:py-1.5"
      />
    </form>
  );
}
