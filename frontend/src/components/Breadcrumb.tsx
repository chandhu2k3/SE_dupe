'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Breadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) return null;

  return (
    <nav style={{ padding: '0.75rem 2rem', fontSize: '0.875rem', color: '#666' }}>
      <Link href="/" style={{ color: '#333', textDecoration: 'none' }}>Home</Link>
      {segments.map((seg, i) => (
        <span key={i}>
          <span style={{ margin: '0 0.5rem' }}>/</span>
          {i === segments.length - 1 ? (
            <span style={{ color: '#999' }}>{seg.charAt(0).toUpperCase() + seg.slice(1)}</span>
          ) : (
            <Link href={'/' + segments.slice(0, i + 1).join('/')} style={{ color: '#333', textDecoration: 'none' }}>
              {seg.charAt(0).toUpperCase() + seg.slice(1)}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
