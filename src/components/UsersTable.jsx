import { useState, useEffect, useMemo } from 'react';
import { Search, ChevronUp, ChevronDown, ChevronsUpDown, AlertCircle } from 'lucide-react';
import './UsersTable.css';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export default function UsersTable() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState('');
  const [sortDir, setSortDir] = useState(null); // 'asc' | 'desc' | null
  const [cityFilter, setCityFilter] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch(API_URL)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (!cancelled) {
          setUsers(data);
          setLoading(false);
        }
      })
      .catch(err => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, []);

  const cities = useMemo(() => {
    const unique = [...new Set(users.map(u => u.address.city))].sort();
    return unique;
  }, [users]);

  const filtered = useMemo(() => {
    let result = users;

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
      );
    }

    if (cityFilter) {
      result = result.filter(u => u.address.city === cityFilter);
    }

    if (sortDir === 'asc') {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortDir === 'desc') {
      result = [...result].sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
  }, [users, search, cityFilter, sortDir]);

  function cycleSortDir() {
    setSortDir(prev => (prev === null ? 'asc' : prev === 'asc' ? 'desc' : null));
  }

  function SortIcon() {
    if (sortDir === 'asc') return <ChevronUp size={14} />;
    if (sortDir === 'desc') return <ChevronDown size={14} />;
    return <ChevronsUpDown size={14} className="sort-icon-neutral" />;
  }

  return (
    <div className="users-page">
      <div className="users-header">
        <div>
          <h2 className="users-title">Users</h2>
          <p className="users-subtitle">Directory from JSONPlaceholder API</p>
        </div>
      </div>

      <div className="users-controls">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search by name or email…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        <select
          value={cityFilter}
          onChange={e => setCityFilter(e.target.value)}
          className="city-filter"
          disabled={loading || !!error}
        >
          <option value="">All cities</option>
          {cities.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      <div className="table-card">
        {loading && (
          <div className="state-container">
            <div className="spinner" />
            <p className="state-text">Loading users…</p>
          </div>
        )}

        {error && (
          <div className="state-container state-error">
            <AlertCircle size={32} strokeWidth={1.5} />
            <p className="state-text">Failed to load users</p>
            <p className="state-sub">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <table className="users-table">
            <thead>
              <tr>
                <th>
                  <button className="sort-btn" onClick={cycleSortDir}>
                    Name <SortIcon />
                  </button>
                </th>
                <th>Email</th>
                <th>Company</th>
                <th>City</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="empty-row">
                    No users match your filters.
                  </td>
                </tr>
              ) : (
                filtered.map(user => (
                  <tr key={user.id}>
                    <td className="td-name">{user.name}</td>
                    <td className="td-email">{user.email}</td>
                    <td>{user.company.name}</td>
                    <td>
                      <span className="city-badge">{user.address.city}</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {!loading && !error && (
        <p className="results-count">
          Showing {filtered.length} of {users.length} users
        </p>
      )}
    </div>
  );
}
