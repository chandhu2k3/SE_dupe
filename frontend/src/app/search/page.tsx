'use client';

import { useState } from 'react';
import { API_BASE_URL } from '@/lib/constants';
import { getToken } from '@/lib/auth';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('user');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = getToken();
      const res = await fetch(${"$"}{API_BASE_URL}/search?query={query}&type={type}, {
        headers: { Authorization: Bearer {token} },
      });
      if (res.ok) setResults(await res.json());
    } catch (err) {
      console.error('Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Search</h1>
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <input value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..." style={{ flex: 1, padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }} />
        <select value={type} onChange={(e) => setType(e.target.value)} style={{ padding: '0.5rem' }}>
          <option value="user">Users</option>
          <option value="school">Schools</option>
          <option value="announcement">Announcements</option>
        </select>
        <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: '#333', color: 'white', border: 'none', borderRadius: '4px' }}>
          Search
        </button>
      </form>
      {loading ? (<p>Searching...</p>) : (
        results.length > 0 ? (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {results.map((r: any, i: number) => (
              <li key={i} style={{ padding: '1rem', border: '1px solid #eee', marginBottom: '0.5rem', borderRadius: '4px' }}>
                {JSON.stringify(r)}
              </li>
            ))}
          </ul>
        ) : query && <p>No results found.</p>
      )}
    </div>
  );
}
