'use client';

import type { ReactNode } from 'react';
import { Link, usePathname } from '@/i18n/navigation';

/**
 * A menu link that marks the page being read, for the eye (an underline, see
 * .nav-link in globals.css) and for screen readers (lot 13, G38). A page
 * below the link's own, such as a party profile under the directory, marks
 * its section: aria-current is then "true" rather than "page".
 */
export default function NavLink({ href, className = '', label, children }: { href: string; className?: string; label?: string; children: ReactNode }) {
  const path = usePathname();
  const current = path === href ? 'page' : path.startsWith(`${href}/`) ? 'true' : undefined;
  return (
    <Link href={href} aria-current={current} aria-label={label} className={`nav-link ${className}`}>
      {children}
    </Link>
  );
}
