import type { ReactNode } from 'react';
import PageHeader from './PageHeader';

/**
 * A page of text (method, about, contact, legal notices): the heading, then
 * sections in one column of readable width, at the normal text size (lot 13,
 * G35). On a wide screen they ran to some 165 characters a line in small type.
 */
export default function TextPage({ title, intro, children }: { title: ReactNode; intro?: ReactNode; children: ReactNode }) {
  return (
    <>
      <PageHeader title={title} intro={intro} />
      <div className="mx-auto max-w-measure">{children}</div>
    </>
  );
}

export function TextSection({ id, title, children }: { id?: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="card scroll-mt-6 space-y-3">
      <h2 className="h-section">{title}</h2>
      {children}
    </section>
  );
}
