/**
 * Country label above a party profile. Deliberately bare since the October
 * 2026 audit (decision 4): no editorial tagline, no decorative motif, not
 * sticky at any width (P7). Lot 3 sets it as a small-caps kicker.
 */
export default function CountryBanner({ countryLabel, kind }: { countryLabel: string; kind?: string }) {
  return (
    <p className="kicker text-[1.05rem]">
      {countryLabel}
      {kind ? ` · ${kind}` : ''}
    </p>
  );
}
