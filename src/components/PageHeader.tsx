import type { ReactNode } from 'react';

/** Centred page heading: small-caps kicker, Bodoni title, intro, closed by a rule. */
export default function PageHeader({
  kicker,
  title,
  intro,
  children,
}: {
  kicker?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="border-b border-line pb-8 pt-10 text-center">
      {kicker ? <p className="kicker text-[1.05rem]">{kicker}</p> : null}
      <h1 className="h-page mt-1">{title}</h1>
      {intro ? <p className="mx-auto mt-3 max-w-measure text-[1.05rem]">{intro}</p> : null}
      {children}
    </div>
  );
}
