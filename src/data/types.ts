export type CountryCode =
  | 'FR'
  | 'DE'
  | 'GB'
  | 'IT'
  | 'NL'
  | 'US'
  | 'SE'
  | 'AT'
  | 'ES'
  | 'HU'
  | 'FI'
  | 'BE'
  | 'CH'
  | 'PT'
  | 'PL'
  | 'NO'
  | 'CZ'
  | 'GR'
  | 'RO'
  | 'SK'
  | 'DK'
  | 'AU'
  | 'CA'
  | 'HR'
  | 'SI'
  | 'BG'
  | 'NZ'
  | 'AR'
  | 'EE'
  | 'LV'
  | 'LU'
  | 'CY'
  | 'IE'
  | 'IS'
  | 'JP';

export type ElectoralStatus = 'pouvoir' | 'opposition' | 'extra-parlementaire';

export type IntentionTag = 'reduction' | 'remigration';

export type ActionStatusTag =
  | 'programme'
  | 'mesures_concretes'
  | 'mesures_concretes_abrogee';

interface SourceBase {
  name: string;
  url: string;
  note?: string;
}

/** A source the fact was checked against: accessedOn is the ISO date of that check. */
export interface CheckedSource extends SourceBase {
  accessedOn: string;
  unverified?: never;
}

/**
 * A source that could not be checked (dead link, blocked site, register
 * refusing automated access). Readers see the reason instead of a date, so
 * nothing is presented as verified when it was not.
 */
export interface UncheckedSource extends SourceBase {
  accessedOn?: never;
  unverified: string;
}

export type Source = CheckedSource | UncheckedSource;

export interface Classification {
  tag: IntentionTag | ActionStatusTag;
  source: Source;
  note?: string;
}

export interface StatusHistoryEntry {
  date: string; // ISO date
  tag: ActionStatusTag;
  note: string;
  source?: Source;
}

export interface SocialAccount {
  platform: string;
  url: string;
  /** Set when the account is the party leader's own, not the party's. */
  leader?: string;
}

/**
 * Tier of the assembly a result is for, so a profile can show national and
 * European results apart from regional and local ones (a Land parliament and
 * the Bundestag do not compare).
 */
export type ResultLevel = 'national' | 'european' | 'regional' | 'local';

/** One past result for a given assembly/chamber — the building block of a party's electoral history. */
export interface ElectoralResult {
  label: string; // e.g. "Élections législatives 2024"
  chamber?: string; // e.g. "Assemblée nationale", "Bundestag", "Sénat"
  level: ResultLevel;
  date: string; // ISO date
  seats: number;
  totalSeats: number; // size of the assembly, so dominance is legible at a glance
  /**
   * Seats filled that day, when fewer than the whole chamber: a by-election
   * (1), half the Australian Senate. `seats` is then the number won that day,
   * not the number the party holds afterwards.
   */
  seatsContested?: number;
  votePercent?: number;
  source: Source;
  /** The party's place in the executive formed after this election, when it governs (lot 5). */
  government?: { summary: string; source: Source };
}

/**
 * Seats a party holds in a national assembly today (lot 10), read on the
 * assembly's own site, or on Wikipedia when that site refuses automated
 * reading. Shown beside the seats won at the last election, which change when
 * members leave, join or are unseated.
 */
export interface CurrentSeats {
  chamber: string; // the name used in electoralHistory, so both figures meet
  seats: number;
  totalSeats: number;
  source: CheckedSource; // accessedOn is the date the figure is given for
}

/** European Parliament representation, tracked separately from national assemblies. */
export interface EuropeanRepresentation {
  meps: number;
  totalCountryMeps?: number; // that country's total MEP allocation, for context
  europeanGroup?: string; // e.g. "Patriotes pour l'Europe (PfE)", or "Non-inscrits"
  source: CheckedSource; // accessedOn is the date the figure is given for
}

/** Local/regional footprint: mayors, regional councillors, etc. — "le maillage national". */
export interface LocalImplantation {
  summary: string;
  mayors?: number;
  /** Seats in regional assemblies (Land, region, voivodeship). */
  regionalCouncillors?: number;
  /** Seats in municipal or district councils. */
  localCouncillors?: number;
  /**
   * The whole a count belongs to, so it reads "62 maires sur 34 875
   * communes" (lot 5): communes (one mayor each), regional assembly seats.
   */
  mayorsOf?: number;
  regionalCouncillorsOf?: number;
  /** Source of the totals, when it is not `source`. */
  totalsSource?: Source;
  /** What the mayors' count covers, when it is wider than the party itself (its allies). */
  mayorsNote?: string;
  source: Source;
  /** Further sources for `summary`, when one page does not cover it all (lot 10). */
  moreSources?: Source[];
}

export interface Party {
  slug: string;
  name: string;
  countryCode: CountryCode;
  positioning: string;
  electoralStatus: ElectoralStatus;
  electoralStatusDetail: string;
  electoralStatusSource: Source;
  /** Further sources for electoralStatusDetail, when one page does not cover it all (lot 10). */
  electoralStatusMoreSources?: Source[];
  currentSeats?: CurrentSeats[];
  officialWebsite: string;
  socialAccounts: SocialAccount[];
  /** Source justifying inclusion in the directory (Manifesto Project / ParlGov / PopuList / CHES) */
  classificationSource: Source;
  intention: Classification;
  actionStatus: Classification;
  actionStatusHistory?: StatusHistoryEntry[];
  /** Past results, most recent first — gives the seats-out-of-total context a single "X sièges" figure can't. */
  electoralHistory?: ElectoralResult[];
  europeanRepresentation?: EuropeanRepresentation;
  localImplantation?: LocalImplantation;
  founded?: number;
  description: string;
  /** Pages behind `description` and `founded` (lot 10). */
  descriptionSources?: Source[];
}

export type ElectionLevel = 'national' | 'regional' | 'local' | 'partial';
export type ElectionStatus = 'a_venir' | 'resultat_connu';

export interface Election {
  id: string;
  countryCode: CountryCode;
  level: ElectionLevel;
  scopeName: string;
  mandateDuration: string;
  powers: string;
  date: string; // ISO date
  status: ElectionStatus;
  result?: string;
  /** Size of the whole assembly or chamber, so a seat count reads as "X sur Y". */
  totalSeats?: number;
  /**
   * Seats actually filled at this election, when fewer than the whole body:
   * by-elections (1), partial renewals (e.g. half the Japanese upper house).
   * Absent means the whole body is renewed.
   */
  seatsContested?: number;
  source: Source;
  /** What followed the vote (a government, a recount), when another page says it. */
  moreSources?: Source[];
}

export type LegislationLevel = 'national' | 'EU';
export type LegislationStatus = 'promulguee' | 'en_discussion' | 'rejetee' | 'invalidee' | 'abrogee' | 'caduque';

export interface Legislation {
  id: string;
  countryOrLevel: CountryCode | 'EU';
  title: string;
  status: LegislationStatus;
  date: string; // ISO date
  description: string;
  source: Source;
}

export interface NewsItem {
  id: string;
  title: string;
  /** Free-form ISO-ish country labels; not restricted to CountryCode since
   * this section tracks initiatives beyond the core party-directory scope. */
  countries: string[];
  date: string; // ISO date
  summary: string;
  legalStatus: string;
  source: Source;
}
