import type { Source } from './types';

/**
 * Public log of corrections (J2). One entry per published error corrected,
 * fact withdrawn or tag changed, newest first. Bilingual from the start since
 * decision 2 of the October 2026 audit is to translate all content.
 *
 * Rule: an entry says what the site claimed, what it says now and why, and
 * cites the source the correction rests on. Rewording, new data and design
 * changes are not corrections and are not logged here.
 */
export type CorrectionKind = 'correction' | 'reclassement' | 'retrait';

export interface Correction {
  id: string;
  date: string; // ISO date the correction went live
  kind: CorrectionKind;
  /** Path on the site, without the locale prefix. */
  page: string;
  summary: { fr: string; en: string };
  source?: Source;
}

export const corrections: Correction[] = [
  {
    id: '2026-12-25-one-nation-senat',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis/one-nation',
    summary: {
      fr: "One Nation au Sénat australien : le parti a gagné 3 sièges en 2025 et 1 en 2022. La fiche présentait comme « obtenus » à ces scrutins les totaux du groupe (4 et 2), alors que seuls 40 des 76 sièges étaient renouvelés. Les élections partielles et les renouvellements partiels indiquent maintenant le nombre de sièges à pourvoir.",
      en: "One Nation in the Australian Senate: the party won 3 seats in 2025 and 1 in 2022. The entry presented the group's totals (4 and 2) as seats \"won\" at those elections, although only 40 of the 76 seats were up for election. By-elections and partial renewals now show the number of seats up for election.",
    },
    source: {
      name: "Wikipedia — 2025 Australian Senate election",
      url: 'https://en.wikipedia.org/wiki/2025_Australian_Senate_election',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-presentations-partis',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis',
    summary: {
      fr: "Présentations des partis, relues une par une. Le Vlaams Blok n'a pas été dissous par la justice : il s'est dissous lui-même en novembre 2004, après la condamnation de trois associations qui lui étaient liées. Santiago Abascal préside Vox depuis septembre 2014, et non depuis sa création. Pauline Hanson n'a pas été députée libérale et n'a pas dirigé One Nation sans interruption. Inger Støjberg a quitté Venstre et n'en a pas été exclue. Le Dansk Folkeparti a soutenu des gouvernements sans jamais y participer. Diana Șoșoacă n'a pas fondé S.O.S. România : elle l'a rejoint en 2022. Les Spartiates ont été fondés en 2017, et non en 2023. Kyriakos Velopoulos a été député du LAOS, et non de Nouvelle Démocratie. Chega a été troisième force avant d'être deuxième, jamais quatrième. La Konfederacja est enregistrée depuis 2019, et non 2023. L'actuelle Lega date de 2017 ; la fiche donnait 1989, année de la Lega Nord. La chaîne à l'origine de Sanseitō a été lancée avant la pandémie. Rupert Lowe a été suspendu de Reform UK, et non exclu. Kostadin Kostadinov est historien, et non journaliste.",
      en: "Party introductions, re-read one by one. Vlaams Blok was not dissolved by the courts: it dissolved itself in November 2004, after three associations linked to it were convicted. Santiago Abascal has led Vox since September 2014, not since its creation. Pauline Hanson was not a Liberal MP and has not led One Nation without interruption. Inger Støjberg left Venstre and was not expelled from it. Dansk Folkeparti supported governments without ever taking part in them. Diana Șoșoacă did not found S.O.S. România: she joined it in 2022. The Spartans were founded in 2017, not 2023. Kyriakos Velopoulos was an MP for LAOS, not New Democracy. Chega was third force before becoming second, never fourth. Konfederacja has been registered since 2019, not 2023. Today's Lega dates from 2017; the entry gave 1989, the year of the Lega Nord. The channel behind Sanseitō was launched before the pandemic. Rupert Lowe was suspended from Reform UK, not expelled. Kostadin Kostadinov is a historian, not a journalist.",
    },
    source: {
      name: "Wikipedia — Vlaams Blok",
      url: 'https://en.wikipedia.org/wiki/Vlaams_Blok',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-statuts-partis',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis',
    summary: {
      fr: "Situation actuelle de quatre partis. Grzegorz Braun a été exclu de la Konfederacja le 17 janvier 2025, avant l'élection présidentielle polonaise et non après. Diana Șoșoacă a été écartée de la présidentielle roumaine de 2024 par la Cour constitutionnelle ; en 2025, c'est le Bureau électoral central qui a rejeté sa candidature. Ilias Kasidiaris a été condamné pour avoir dirigé une organisation criminelle, et non pour y avoir appartenu. L'UDR a gagné deux législatives partielles sous son nom, en octobre 2025 et février 2026 ; la fiche disait qu'elle n'avait jamais disputé de législatives.",
      en: "Current situation of four parties. Grzegorz Braun was expelled from Konfederacja on 17 January 2025, before the Polish presidential election and not after it. Diana Șoșoacă was barred from the 2024 Romanian presidential election by the Constitutional Court; in 2025 it was the Central Electoral Bureau that rejected her candidacy. Ilias Kasidiaris was convicted of directing a criminal organisation, not of belonging to one. The UDR has won two legislative by-elections under its own name, in October 2025 and February 2026; the entry said it had never contested a legislative election.",
    },
    source: {
      name: "Wikipedia — Confederation of the Polish Crown",
      url: 'https://en.wikipedia.org/wiki/Confederation_of_the_Polish_Crown',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-retrait-presentations',
    date: '2026-12-25',
    kind: 'retrait',
    page: '/partis',
    summary: {
      fr: "Affirmations retirées des fiches, faute de source précise : SNS « plus ancien parti nationaliste slovaque encore actif » ; ĽSNS « dissous par la justice slovaque en 2024 » ; UDR « charnière entre la droite parlementaire classique et le RN » ; Miðflokkurinn « seul parti islandais de cette envergure » restrictif sur l'immigration ; Mi Hazánk « parti le plus radical » entré au Parlement hongrois depuis 1945 et fondé avec des cadres de la Garde hongroise ; Restore Britain plus nombreux en adhérents « que la plupart des partis établis britanniques » ; reproches de la Konfederacja au PiS sur l'immigration de travail ; politique migratoire danoise parmi « les plus restrictives d'Europe du Nord ».",
      en: "Statements withdrawn from the entries for lack of a precise source: SNS \"the oldest Slovak nationalist party still active\"; ĽSNS \"dissolved by the Slovak courts in 2024\"; UDR \"the hinge between the traditional parliamentary right and the RN\"; Miðflokkurinn \"the only Icelandic party of this size\" restrictive on immigration; Mi Hazánk \"the most radical party\" to enter the Hungarian parliament since 1945, founded with Hungarian Guard officials; Restore Britain with more members \"than most established British parties\"; Konfederacja's criticism of PiS over labour immigration; Danish migration policy among \"the most restrictive in northern Europe\".",
    },
  },
  {
    id: '2026-12-25-implantation-locale',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis',
    summary: {
      fr: "Implantation locale des partis, relue fiche par fiche. Vlaams Belang : le parti a un bourgmestre, à Ninove, depuis les élections d'octobre 2024 ; la fiche disait qu'il n'en avait aucun. Chega a gagné trois mairies en octobre 2025, et non aucune. Le FPÖ dirige la Styrie depuis décembre 2024 ; la fiche disait qu'il ne présidait aucun Land. Fratelli d'Italia est premier parti dans 8 régions sur 21, et non dans la majorité. L'UDC n'est pas le premier parti de la plupart des gouvernements cantonaux : elle y a moins d'un cinquième des sièges. Rassemblement National : 74 mairies avec l'UDR, contre 22 pour le RN avant le scrutin de mars 2026 ; la fiche donnait 62 et 17. Les fiches de Sverigedemokraterna, de Perussuomalaiset et de One Nation dataient d'avant leurs dernières élections locales ou régionales.",
      en: "Local presence of the parties, re-read entry by entry. Vlaams Belang: the party has had a mayor, in Ninove, since the October 2024 elections; the entry said it had none. Chega won three town halls in October 2025, not none. The FPÖ has led Styria since December 2024; the entry said it headed no state. Fratelli d'Italia is the first party in 8 of 21 regions, not in most of them. The UDC is not the first party in most cantonal governments: it holds less than a fifth of their seats. Rassemblement National: 74 town halls with the UDR, against 22 for the RN before the March 2026 vote; the entry gave 62 and 17. The entries for Sverigedemokraterna, Perussuomalaiset and One Nation predated their latest local or state elections.",
    },
    source: {
      name: "Wikipedia — 2024 Belgian local elections",
      url: 'https://en.wikipedia.org/wiki/2024_Belgian_local_elections',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-chiffres-precises',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis',
    summary: {
      fr: "Trois chiffres précisés dans les fiches. BSW : aux élections fédérales de 2025, le parti a manqué le seuil de 5 % de 0,02 point (4,981 %), et non de 0,03. AUR et S.O.S. România : 134 sièges étaient pourvus au Sénat roumain en 2024, et non 136. AfD : ses 15 eurodéputés siègent tous au groupe Europe des nations souveraines ; la fiche en comptait 14.",
      en: "Three figures made exact in the profiles. BSW: at the 2025 federal election, the party missed the 5% threshold by 0.02 points (4.981%), not 0.03. AUR and S.O.S. România: 134 seats were filled in the Romanian Senate in 2024, not 136. AfD: its 15 MEPs all sit in the Europe of Sovereign Nations group; the profile counted 14.",
    },
    source: {
      name: "Die Bundeswahlleiterin — résultat définitif Bundestagswahl 2025",
      url: 'https://www.bundeswahlleiterin.de/info/presse/mitteilungen/bundestagswahl-2025/29_25_endgueltiges-ergebnis.html',
      accessedOn: '2026-12-23',
    },
  },
  {
    id: '2026-12-25-retrait-complement',
    date: '2026-12-25',
    kind: 'retrait',
    page: '/partis',
    summary: {
      fr: "Autres affirmations retirées des fiches et de la page des élections, faute de source précise : le Rassemblement National « encore rare dans les grandes villes » ; aux élections locales anglaises de 2026, Labour « pour la première fois troisième » ; Hrvatski suverenisti « plus radical encore » que Domovinski pokret, et ce dernier « peu implanté dans les autres grandes villes croates » ; Fidesz, maillage local « le plus dense du pays en zone rurale » ; Sverigedemokraterna sans présidence « d'aucune grande municipalité » ; Perussuomalaiset « premier ou deuxième parti dans de nombreuses communes » en 2021 ; Futuro Nazionale parmi « les mieux dotés en militants » ; BSW « meilleur score jamais obtenu par un nouveau parti allemand sans siège », et son projet de groupe européen en 2024 ; JA21 porté par le ralliement d'une ancienne secrétaire d'État issue du PVV ; EKRE « seule véritable opposition » ; l'exclusion des Spartiates des européennes de 2024 « soutenue par l'ensemble des grands partis grecs » ; Nye Borgerlige sans siège à l'élection danoise de mars 2026, et l'appel de Pernille Vermund à dissoudre ce parti ; Grzegorz Braun refusé par les trois groupes de droite du Parlement européen ; Republika « en progression constante dans les sondages » ; l'UDC « en permanence au Conseil fédéral depuis 1929 ».",
      en: "Other statements withdrawn from the profiles and the elections page for lack of a precise source: the Rassemblement National \"still rare in the large cities\"; Labour \"third for the first time\" at the 2026 English local elections; Hrvatski suverenisti \"even more radical\" than Domovinski pokret, and the latter \"with little presence in the other large Croatian cities\"; Fidesz's local network \"the densest in the country in rural areas\"; Sverigedemokraterna without the leadership \"of any large municipality\"; Perussuomalaiset \"first or second party in many municipalities\" in 2021; Futuro Nazionale among \"the best endowed with activists\"; BSW \"best score ever by a new German party without a seat\", and its plan for a European group in 2024; JA21 carried by the arrival of a former state secretary from the PVV; EKRE \"the only real opposition\"; the exclusion of the Spartans from the 2024 European election \"backed by all the major Greek parties\"; Nye Borgerlige without a seat at the Danish election of March 2026, and Pernille Vermund's call to dissolve that party; Grzegorz Braun turned down by the three right-wing groups of the European Parliament; Republika \"rising steadily in the polls\"; the SVP \"permanently in the Federal Council since 1929\".",
    },
  },
  {
    id: '2026-12-25-retrait-implantation',
    date: '2026-12-25',
    kind: 'retrait',
    page: '/partis',
    summary: {
      fr: "Sections « implantation locale » de NZ First et d'Elliniki Lisi retirées : elles ne citaient que la page d'accueil d'un journal et aucune source précise n'a été trouvée. Pour la même raison, les fiches ne disent plus que le Rassemblement National a atteint en 2026 la « plus forte implantation locale de l'histoire du parti », ni que l'UDR a conclu avec lui « des accords de désistement réciproque ».",
      en: "\"Local presence\" sections of NZ First and Elliniki Lisi withdrawn: they cited only a newspaper's home page and no precise source was found. For the same reason, the entries no longer say that in 2026 the Rassemblement National reached \"the strongest local presence in the party's history\", or that the UDR had concluded \"mutual withdrawal agreements\" with it.",
    },
  },
  {
    id: '2026-12-25-resultats-page-elections',
    date: '2026-12-25',
    kind: 'correction',
    page: '/elections',
    summary: {
      fr: "Page des élections : résultats relus un par un. Portugal (18 mai 2025) : Chega a obtenu 60 sièges et non 58, l'Alliance démocratique 91 et non 89, et le score de Chega n'a pas doublé (18,1 %, puis 22,8 %). Slovénie (22 mars 2026) : 28,66 % pour Svoboda et 27,88 % pour le SDS, et non 28,55 % et 28,21 %. Allemagne (2025) : 28,5 % pour la CDU/CSU, et non 28,6 %. Australie (2025) : One Nation a un siège de plus au Sénat dans deux États, et non dans trois : celui du Queensland lui appartenait déjà. Écosse (2026) : 15,8 % et 16,6 % pour Reform UK, et non « 18-19 % ». Municipales françaises de 2026 : 74 mairies pour le RN et l'UDR réunis, contre 22 pour le RN avant le scrutin ; la page donnait 62 et 17 pour le RN seul. Municipales néerlandaises de 2026 : le nombre d'électeurs du Forum voor Democratie a été multiplié par cinq, et non par quatre.",
      en: "Elections page: results re-read one by one. Portugal (18 May 2025): Chega won 60 seats, not 58, the Democratic Alliance 91, not 89, and Chega's share did not double (18.1%, then 22.8%). Slovenia (22 March 2026): 28.66% for Svoboda and 27.88% for the SDS, not 28.55% and 28.21%. Germany (2025): 28.5% for the CDU/CSU, not 28.6%. Australia (2025): One Nation gained a Senate seat in two states, not three: it already held the one in Queensland. Scotland (2026): 15.8% and 16.6% for Reform UK, not \"18-19%\". French municipal elections of 2026: 74 town halls for the RN and the UDR together, against 22 for the RN before the vote; the page gave 62 and 17 for the RN alone. Dutch municipal elections of 2026: the number of Forum voor Democratie voters grew fivefold, not fourfold.",
    },
    source: {
      name: "Wikipedia — 2025 Portuguese legislative election",
      url: 'https://en.wikipedia.org/wiki/2025_Portuguese_legislative_election',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-resultats-fiches',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis',
    summary: {
      fr: "Résultats électoraux des fiches, relus un par un. PVV (2025) : 16,66 % des voix, et non 15,3 %. Rassemblement National (2024) : 125 élus et 32,05 % des voix au second tour ; la fiche associait 126 sièges à un score de 37,1 %, qui compte aussi ses alliés. Reform UK (Écosse, 2026) : 16,6 % des voix de liste, et non 18,5 %. Fidesz (2026) : le parti recule en voix, de 54,13 % à 38,61 %, alors que la fiche disait qu'il progressait. PiS (Sénat, 2023) : recul de 48 à 34 sièges, et non de 46. Konfederacja (2019) : c'étaient les premières législatives de la coalition, qui n'avait donc pas « gagné 8 sièges ». Chega (2024) : le parti était déjà la troisième force du Parlement depuis 2022. Niki (2023) : entrée au Parlement quatre ans après sa fondation, et non un an. ELAM (2026) : ce n'était pas la plus forte progression du scrutin, car deux partis créés depuis 2021 ont obtenu quatre sièges chacun. SDS (2026) : 27,88 %, et non 28,21 %.",
      en: "Election results on the party entries, re-read one by one. PVV (2025): 16.66% of the vote, not 15.3%. Rassemblement National (2024): 125 members elected and 32.05% of the second-round vote; the entry paired 126 seats with a share of 37.1%, which also counts its allies. Reform UK (Scotland, 2026): 16.6% of the list vote, not 18.5%. Fidesz (2026): the party lost votes, from 54.13% to 38.61%, whereas the entry said it had gained. PiS (Senate, 2023): down from 48 to 34 seats, not from 46. Konfederacja (2019): it was the coalition's first parliamentary election, so it had not \"gained 8 seats\". Chega (2024): the party had already been the third force in parliament since 2022. Niki (2023): entered parliament four years after its founding, not one. ELAM (2026): this was not the largest gain of the election, as two parties created since 2021 won four seats each. SDS (2026): 27.88%, not 28.21%.",
    },
    source: {
      name: "Kiesraad — Verkiezingsuitslagen, Tweede Kamer 29 oktober 2025",
      url: 'https://www.verkiezingsuitslagen.nl/verkiezingen/detail/TK20251029',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-retrait-elections',
    date: '2026-12-25',
    kind: 'retrait',
    page: '/elections',
    summary: {
      fr: "Affirmations retirées de la page des élections, faute de source : aux élections locales britanniques de 2026, « la plus forte progression jamais enregistrée par un parti hors des deux principaux » (Reform UK) et le gain de 441 sièges des Verts, que la source cite aussi à 411 ; aux municipales néerlandaises de 2026, les « 104 communes » du Forum voor Democratie et son absence de tout exécutif municipal ; aux municipales françaises de 2026, Nice comme « seule ville de plus de 200 000 habitants gagnée par l'extrême droite ».",
      en: "Statements withdrawn from the elections page for lack of a source: for the 2026 United Kingdom local elections, \"the largest gain ever recorded by a party outside the main two\" (Reform UK) and the Greens' gain of 441 seats, which the source also gives as 411; for the 2026 Dutch municipal elections, Forum voor Democratie's \"104 municipalities\" and its absence from every municipal executive; for the 2026 French municipal elections, Nice as \"the only city of more than 200,000 inhabitants won by the far right\".",
    },
    source: {
      name: "Wikipedia — 2026 United Kingdom local elections",
      url: 'https://en.wikipedia.org/wiki/2026_United_Kingdom_local_elections',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-berlin-2026',
    date: '2026-12-25',
    kind: 'correction',
    page: '/elections',
    summary: {
      fr: "Élections de Berlin (20 septembre 2026) : la page des élections et les fiches de l'AfD et du BSW donnaient des chiffres provisoires pour définitifs. Le Parlement élu compte 153 sièges, et non 158 ; Die Linke en a obtenu 45, et non 47, la CDU 33, et non 34. La participation (74,2 %) n'était pas la plus élevée depuis 1990 : celle de 2021 l'avait dépassée.",
      en: "Berlin election (20 September 2026): the elections page and the AfD and BSW entries gave provisional figures as final. The elected parliament has 153 seats, not 158; Die Linke won 45, not 47, and the CDU 33, not 34. Turnout (74.2%) was not the highest since 1990: it was higher in 2021.",
    },
    source: {
      name: "Abgeordnetenhaus Berlin — Fraktionen",
      url: 'https://www.parlament-berlin.de/das-parlament/fraktionen',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-vox-andalousie',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis/vox',
    summary: {
      fr: "Vox : la fiche oubliait l'Andalousie parmi les régions où le parti gouverne avec le PP. La coalition y est en fonction depuis le 9 juillet 2026. Sur la page des élections, le scrutin d'Aragon était présenté comme le premier des quatre votes régionaux espagnols de 2025-2026 ; l'Estrémadure avait voté avant lui, le 21 décembre 2025.",
      en: "Vox: the entry left Andalusia out of the regions where the party governs with the PP. The coalition there has been in office since 9 July 2026. On the elections page, the Aragon vote was described as the first of Spain's four regional elections of 2025-2026; Extremadura had voted before it, on 21 December 2025.",
    },
    source: {
      name: "Wikipedia — Third government of Juanma Moreno",
      url: 'https://en.wikipedia.org/wiki/Third_government_of_Juanma_Moreno',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-asielnoodmaatregelenwet',
    date: '2026-12-25',
    kind: 'correction',
    page: '/legislation',
    summary: {
      fr: "Loi d'urgence néerlandaise sur l'asile (Asielnoodmaatregelenwet) : la page la donnait « en discussion » et jamais votée. Déposée le 7 mars 2025, et non le 25 octobre 2024, elle a été adoptée par la Tweede Kamer le 3 juillet 2025, puis rejetée par le Sénat le 21 avril 2026.",
      en: "Dutch emergency asylum law (Asielnoodmaatregelenwet): the page listed it as \"under discussion\" and never voted on. Tabled on 7 March 2025, not 25 October 2024, it was passed by the Tweede Kamer on 3 July 2025, then rejected by the Senate on 21 April 2026.",
    },
    source: {
      name: "Eerste Kamer — Asielnoodmaatregelenwet (36.704)",
      url: 'https://www.eerstekamer.nl/wetsvoorstel/36704_asielnoodmaatregelenwet',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-parlement-europeen',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis',
    summary: {
      fr: "Parlement européen : le nombre, le groupe ou le nom des eurodéputés étaient faux ou dépassés sur plusieurs fiches. Sont corrigés, d'après la liste officielle des députés en exercice : Rassemblement National (29 et non 30), AUR (3 et non 6), BSW (4 et non 5), Republika (2 et non 1) et Domovinski pokret (aucun et non 1) ; le groupe du SPD tchèque (Europe des nations souveraines) et la situation de l'ADR (non-inscrit) ; le nom de l'élue de Mi Hazánk (Zsuzsanna Borvendég et non László Toroczkai). Trois notes étaient fausses : le PiS n'est pas la première délégation du groupe ECR, Fratelli d'Italia y comptant plus d'élus ; le SNS n'a pas perdu de siège en 2024, n'en ayant obtenu aucun en 2019 ; le FVD a recueilli 2,49 % des voix en 2024, et non 1,9 %.",
      en: "European Parliament: the number, group or name of MEPs was wrong or outdated in several entries. Corrected, from the official list of sitting members: Rassemblement National (29, not 30), AUR (3, not 6), BSW (4, not 5), Republika (2, not 1) and Domovinski pokret (none, not 1); the group of the Czech SPD (Europe of Sovereign Nations) and the position of the ADR (non-attached); the name of Mi Hazánk's MEP (Zsuzsanna Borvendég, not László Toroczkai). Three notes were wrong: PiS is not the largest delegation in the ECR group, where Fratelli d'Italia has more members; the SNS did not lose a seat in 2024, having won none in 2019; the FVD won 2.49% of the vote in 2024, not 1.9%.",
    },
    source: {
      name: "Parlement européen, données ouvertes — députés en exercice",
      url: 'https://data.europarl.europa.eu/api/v2/meps/show-current',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-domovinski-pokret-opposition',
    date: '2026-12-25',
    kind: 'reclassement',
    page: '/partis/domovinski-pokret',
    summary: {
      fr: "Domovinski pokret : le parti passe de « au pouvoir » à « dans l'opposition ». Son président, Ivan Penava, a annoncé le 16 décembre 2026 sa sortie du gouvernement croate.",
      en: "Domovinski pokret: the party moves from \"in power\" to \"in opposition\". On 16 December 2026 its leader, Ivan Penava, announced its withdrawal from the Croatian government.",
    },
    source: {
      name: "Index.hr — Penava: Izlazimo iz vlade",
      url: 'https://www.index.hr/clanak.aspx?id=2869525',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-spartiates',
    date: '2026-12-25',
    kind: 'reclassement',
    page: '/partis/spartiates',
    summary: {
      fr: "Spartiates : le parti passe de « dans l'opposition » à « sans élu au parlement national ». La fiche lui attribuait encore douze députés, alors que la Cour suprême spéciale a annulé l'élection de trois d'entre eux le 10 juin 2025 et que le groupe a été dissous deux jours plus tard.",
      en: "Spartiates: the party moves from \"in opposition\" to \"no seat in the national parliament\". The entry still credited it with twelve deputies, although the Special Supreme Court annulled the election of three of them on 10 June 2025 and the group was dissolved two days later.",
    },
    source: {
      name: "Proto Thema — The Electoral Court decides for the Spartans: three MPs lose their seats, including Stigas",
      url: 'https://en.protothema.gr/2025/06/10/the-electoral-court-decides-for-the-spartans-three-mps-lose-their-seats-including-stigas/',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-republika-sans-elu',
    date: '2026-12-25',
    kind: 'reclassement',
    page: '/partis/republika-sk',
    summary: {
      fr: "Republika : le parti passe de « dans l'opposition » à « sans élu au parlement national ». Il a obtenu 4,75 % des voix en septembre 2023, sous le seuil de 5 % nécessaire pour entrer au Conseil national slovaque.",
      en: "Republika: the party moves from \"in opposition\" to \"no seat in the national parliament\". It won 4.75% of the vote in September 2023, below the 5% threshold needed to enter the Slovak National Council.",
    },
    source: {
      name: "Wikipedia — Republic Movement (Slovakia)",
      url: 'https://en.wikipedia.org/wiki/Republic_Movement_(Slovakia)',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-bsw-sans-elu',
    date: '2026-12-25',
    kind: 'reclassement',
    page: '/partis/bsw',
    summary: {
      fr: "BSW : le parti passe de « dans l'opposition » à « sans élu au parlement national », puisqu'il n'a aucun siège au Bundestag. La fiche indiquait aussi qu'il n'avait participé à aucun gouvernement : il a gouverné le Brandebourg avec le SPD jusqu'en janvier 2026 et la Thuringe avec la CDU et le SPD jusqu'en septembre 2026. L'écart au seuil de 5 % en 2025 était de 0,02 point, et non de 0,03. Le nom est mis à jour : le parti s'appelle Bündnis Soziale Gerechtigkeit und Wirtschaftliche Vernunft depuis le 1er octobre 2026.",
      en: "BSW: the party moves from \"in opposition\" to \"no seat in the national parliament\", since it has no seat in the Bundestag. The entry also said that it had taken part in no government: it governed Brandenburg with the SPD until January 2026 and Thuringia with the CDU and SPD until September 2026. It missed the 5% threshold in 2025 by 0.02 points, not 0.03. The name has been updated: the party has been called Bündnis Soziale Gerechtigkeit und Wirtschaftliche Vernunft since 1 October 2026.",
    },
    source: {
      name: "Wikipedia — BSW (political party)",
      url: 'https://en.wikipedia.org/wiki/BSW_(political_party)',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-sieges-actuels',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis',
    summary: {
      fr: "Sièges actuels : plusieurs fiches donnaient pour actuel un nombre de députés dépassé. Sont corrigés : Rassemblement National (120 et non 126), PVV (19 et non 26, ce qui n'en fait plus le premier groupe d'opposition), PiS (147 et non 194), NIKI (8 et non 10), Elliniki Lisi (11 et non 12), Perussuomalaiset (45 et non 46), EKRE (9 et non « environ 10 »), Hrvatski suverenisti (1 et non 2) et One Nation, dont la fiche omettait le député Barnaby Joyce, venu des Nationals en décembre 2025. Les fiches indiquent désormais les sièges actuels, datés et sourcés, à côté des sièges gagnés au dernier scrutin.",
      en: "Current seats: several entries gave an outdated number of deputies as current. Corrected: Rassemblement National (120, not 126), PVV (19, not 26, so it is no longer the largest opposition group), PiS (147, not 194), NIKI (8, not 10), Elliniki Lisi (11, not 12), Perussuomalaiset (45, not 46), EKRE (9, not \"about 10\"), Hrvatski suverenisti (1, not 2) and One Nation, whose entry left out Barnaby Joyce, a member who came from the Nationals in December 2025. The entries now give current seats, dated and sourced, beside the seats won at the last election.",
    },
  },
  {
    id: '2026-12-25-vukovar',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis/domovinski-pokret',
    summary: {
      fr: "Vukovar : les fiches de Domovinski pokret et de Hrvatski suverenisti indiquaient qu'Ivan Penava, maire depuis 2013, y avait été battu de 184 voix en mai 2025. Le candidat battu, le 1er juin 2025, était Domagoj Bilić ; Ivan Penava, maire depuis 2014, ne se représentait pas. La fiche de Hrvatski suverenisti ne mentionne plus de coalition à Split, dont la source citée ne parlait pas.",
      en: "Vukovar: the entries for Domovinski pokret and Hrvatski suverenisti said that Ivan Penava, mayor since 2013, had been beaten there by 184 votes in May 2025. The candidate beaten, on 1 June 2025, was Domagoj Bilić; Ivan Penava, mayor since 2014, was not standing again. The Hrvatski suverenisti entry no longer mentions a coalition in Split, about which the cited source said nothing.",
    },
    source: {
      name: "HRT — Vukovar: Pobijedio Marijan Pavliček, DP izgubio glavnu utvrdu",
      url: 'https://vijesti.hrt.hr/hrvatska/domovinski-pokret-izgubio-vukovar-pobijedio-suverenist-m-pavlicek-12184051',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-rn-appel',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis/rassemblement-national',
    summary: {
      fr: "Rassemblement National : la fiche indiquait que l'éligibilité de Marine Le Pen dépendait encore d'une procédure en appel. La cour d'appel de Paris a rendu son arrêt le 7 juillet 2026 : condamnée, elle a déjà purgé la part ferme de son inéligibilité (15 mois) et peut se présenter à l'élection présidentielle de 2027.",
      en: "Rassemblement National: the entry said that Marine Le Pen's eligibility still depended on appeal proceedings. The Paris Court of Appeal delivered its ruling on 7 July 2026: convicted, she has already served the non-suspended part of her ban from standing (15 months) and can run in the 2027 presidential election.",
    },
    source: {
      name: "LCP — Marine Le Pen condamnée par la justice, mais éligible : comment la cour d'appel de Paris a motivé sa décision",
      url: 'https://lcp.fr/actualites/marine-le-pen-condamnee-par-la-justice-mais-eligible-comment-la-cour-d-appel-de-paris-a',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-danmarksdemokraterne-rang',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis/danmarksdemokraterne',
    summary: {
      fr: "Danmarksdemokraterne : la fiche présentait le parti comme la « troisième force politique du Folketing » après les élections de 2022. Avec 14 sièges, il était arrivé cinquième.",
      en: "Danmarksdemokraterne: the entry described the party as the \"third political force in the Folketing\" after the 2022 election. With 14 seats, it had come fifth.",
    },
    source: {
      name: "Wikipédia — Folketingsvalget 2022",
      url: 'https://da.wikipedia.org/wiki/Folketingsvalget_2022',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-sns-danko',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis/sns',
    summary: {
      fr: "SNS : la fiche indiquait que le président du parti, Andrej Danko, était ministre du gouvernement Fico. Il est vice-président du Conseil national slovaque depuis le 25 octobre 2023.",
      en: "SNS: the entry said that the party's leader, Andrej Danko, was a minister in the Fico government. He has been a deputy speaker of the Slovak National Council since 25 October 2023.",
    },
    source: {
      name: "Wikipedia — National Council (Slovakia)",
      url: 'https://en.wikipedia.org/wiki/National_Council_(Slovakia)',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-ekre-coalition',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis/ekre',
    summary: {
      fr: "EKRE : la fiche plaçait encore les sociaux-démocrates (SDE) dans la coalition au pouvoir en Estonie. Ils en sont sortis en mars 2025 ; le gouvernement de Kristen Michal réunit depuis le Parti de la réforme et Eesti 200.",
      en: "EKRE: the entry still placed the Social Democrats (SDE) in Estonia's ruling coalition. They left it in March 2025; Kristen Michal's government has since been made up of the Reform Party and Eesti 200.",
    },
    source: {
      name: "OSW — Estonia: Michal's new centre-right government",
      url: 'https://www.osw.waw.pl/en/publikacje/analyses/2025-03-26/estonia-michals-new-centre-right-government',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-fpo-coalition',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis/fpo',
    summary: {
      fr: "FPÖ : la fiche présentait le gouvernement Stocker comme la « première coalition tripartite » d'Autriche. C'est la première depuis 1949, non la première de l'histoire du pays.",
      en: "FPÖ: the entry described the Stocker government as Austria's \"first three-party coalition\". It is the first since 1949, not the first in the country's history.",
    },
    source: {
      name: "Wikipedia — Stocker government",
      url: 'https://en.wikipedia.org/wiki/Stocker_government',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-lega-salvini',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis/lega',
    summary: {
      fr: "Lega : la fiche présentait Matteo Salvini comme président du parti. Il en est le secrétaire fédéral, comme il l'était de la Lega Nord depuis décembre 2013.",
      en: "Lega: the entry described Matteo Salvini as the party's president. He is its federal secretary, as he had been of the Lega Nord since December 2013.",
    },
    source: {
      name: "Wikipedia — Matteo Salvini",
      url: 'https://en.wikipedia.org/wiki/Matteo_Salvini',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-reform-uk-farage',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis/reform-uk',
    summary: {
      fr: "Reform UK : la fiche faisait débuter la direction de Nigel Farage en septembre 2024. Il dirige le parti depuis le 3 juin 2024.",
      en: "Reform UK: the entry dated Nigel Farage's leadership from September 2024. He has led the party since 3 June 2024.",
    },
    source: {
      name: "Wikipedia — Nigel Farage",
      url: 'https://en.wikipedia.org/wiki/Nigel_Farage',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-futuro-nazionale-elus',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis/futuro-nazionale',
    summary: {
      fr: "Futuro Nazionale : la fiche indiquait que tous ses parlementaires avaient été élus sous l'étiquette de la Lega. C'est le cas de la plupart de ses députés, mais pas de tous : Emanuele Pozzolo, le premier à l'avoir rejoint, venait de Fratelli d'Italia. Elle écrivait aussi que Roberto Vannacci avait été expulsé du groupe Patriotes pour l'Europe : il l'a quitté le 3 février 2026, en même temps que la Lega.",
      en: "Futuro Nazionale: the entry said that all its parliamentarians had been elected under the Lega's label. That is true of most of its deputies, but not all: Emanuele Pozzolo, the first to join it, came from Fratelli d'Italia. It also said that Roberto Vannacci had been expelled from the Patriots for Europe group: he left it on 3 February 2026, at the same time as the Lega.",
    },
    source: {
      name: "Wikipédia — Futuro Nazionale",
      url: 'https://it.wikipedia.org/wiki/Futuro_Nazionale',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-konfederacja-tusk',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis/konfederacja',
    summary: {
      fr: "Konfederacja : la fiche faisait débuter le gouvernement de Donald Tusk en octobre 2023, date des élections. Il est en fonction depuis le 13 décembre 2023.",
      en: "Konfederacja: the entry dated Donald Tusk's government from October 2023, the month of the election. It has been in office since 13 December 2023.",
    },
    source: {
      name: "Wikipédia — Trzeci rząd Donalda Tuska",
      url: 'https://pl.wikipedia.org/wiki/Trzeci_rz%C4%85d_Donalda_Tuska',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-25-midflokkurinn-reykjavik',
    date: '2026-12-25',
    kind: 'correction',
    page: '/partis/midflokkurinn',
    summary: {
      fr: "Miðflokkurinn : la fiche et la page des élections présentaient le scrutin de mai 2026 à Reykjavik comme la première entrée du parti au conseil municipal. Il y avait déjà obtenu un siège en 2018.",
      en: "Miðflokkurinn: the entry and the elections page described the May 2026 election in Reykjavik as the party's first entry onto the city council. It had already won a seat there in 2018.",
    },
    source: {
      name: "Wikipedia — Reykjavík City Council",
      url: 'https://en.wikipedia.org/wiki/Reykjav%C3%ADk_City_Council',
      accessedOn: '2026-12-25',
    },
  },
  {
    id: '2026-12-23-vox-gouvernements-regionaux',
    date: '2026-12-23',
    kind: 'correction',
    page: '/partis/vox',
    summary: {
      fr: "Vox : la fiche indiquait que le parti siégeait au gouvernement de Castille-et-León « depuis 2022 », en ne citant que la page d'accueil d'El País. Vox a quitté le 11 juillet 2024 tous ses gouvernements régionaux, Castille-et-León comprise, avant d'y revenir en 2026 en Estrémadure, en Aragon et en Castille-et-León.",
      en: "Vox: the entry said the party had sat in the government of Castile and León \"since 2022\", citing only El País's home page. On 11 July 2024 Vox left all its regional governments, Castile and León included, before returning in 2026 in Extremadura, Aragon and Castile and León.",
    },
    source: {
      name: "El Debate — Vox pierde cuatro vicepresidencias, once consejerías e influencia sobre 11,5 millones de españoles",
      url: 'https://www.eldebate.com/espana/20240711/vox-pierde-cuatro-vicepresidencias-once-consejerias-abandonar-gobiernos-pp_212495.html',
      accessedOn: '2026-12-23',
    },
  },
  {
    id: '2026-12-23-bsw-mesures-regionales',
    date: '2026-12-23',
    kind: 'reclassement',
    page: '/partis/bsw',
    summary: {
      fr: "BSW : le statut d'action passe de « programme » à « mesures concrètes », en application de la règle sur les gouvernements régionaux précisée le même jour. La fiche indiquait que les mesures adoptées dans les Länder n'avaient pas été examinées. En Thuringe, le gouvernement CDU–BSW–SPD, où le BSW détenait trois ministères jusqu'en septembre 2026, a ouvert en août 2025 le premier centre de rétention administrative du Land, à Arnstadt, toujours en service.",
      en: "BSW: the action status moves from \"programme\" to \"concrete measures\", applying the rule on regional governments clarified the same day. The entry said that measures adopted in the states had not been examined. In Thuringia, the CDU–BSW–SPD government, in which the BSW held three ministries until September 2026, opened the state's first immigration detention centre, in Arnstadt, in August 2025; it is still in operation.",
    },
    source: {
      name: "Ministère de la Justice, des Migrations et de la Protection des consommateurs de Thuringe — Abschiebungshaft hat Priorität",
      url: 'https://justiz.thueringen.de/aktuelles/veranstaltungen/detailseite/abschiebungshaft-hat-prioritaet',
      accessedOn: '2026-12-23',
    },
  },
  {
    id: '2026-12-23-fr-legislatives',
    date: '2026-12-23',
    kind: 'correction',
    page: '/elections',
    summary: {
      fr: "France : le suivi électoral annonçait des élections législatives vers le 1er juin 2027, « échéance normale de la 17e législature ». Cette Assemblée a été élue en juillet 2024 après la dissolution du 9 juin 2024 ; sauf nouvelle dissolution, son mandat court jusqu'en juin 2029, avec un premier tour au plus tard le 17 juin 2029.",
      en: "France: the election tracker announced a legislative election around 1 June 2027, \"the normal end of the 17th legislature\". This Assembly was elected in July 2024 after the dissolution of 9 June 2024; barring another dissolution, its term runs until June 2029, with a first round on 17 June 2029 at the latest.",
    },
    source: {
      name: 'Wikipédia — Prochaines élections législatives françaises',
      url: 'https://fr.wikipedia.org/wiki/Prochaines_%C3%A9lections_l%C3%A9gislatives_fran%C3%A7aises',
      accessedOn: '2026-12-23',
    },
  },
  {
    id: '2026-12-15-bg-gouvernement',
    date: '2026-12-15',
    kind: 'correction',
    page: '/elections',
    summary: {
      fr: "Bulgarie : la fiche des législatives du 19 avril 2026 annonçait un « gouvernement de coalition à former entre GERB, PP-DB et d'autres forces pro-européennes ». Progressive Bulgarie, la coalition de Roumen Radev, a obtenu la majorité absolue (131 sièges sur 240) et le gouvernement Radev, formé de ce seul parti, a été investi le 8 mai 2026.",
      en: "Bulgaria: the entry for the legislative election of 19 April 2026 announced \"a coalition government to be formed between GERB, PP-DB and other pro-European forces\". Progressive Bulgaria, Rumen Radev's coalition, won an absolute majority (131 of 240 seats) and the Radev government, made up of that party alone, was sworn in on 8 May 2026.",
    },
    source: {
      name: "Wikipedia — Radev government",
      url: "https://en.wikipedia.org/wiki/Radev_government",
      accessedOn: '2026-12-15',
    },
  },
  {
    id: '2026-12-15-vazrazhdane-rang',
    date: '2026-12-15',
    kind: 'correction',
    page: '/partis/vazrazhdane',
    summary: {
      fr: "Bulgarie : Vazrazhdane était présenté comme la deuxième force politique du pays avant les législatives d'avril 2026, sur sa fiche et sur celle du scrutin. Aux élections d'octobre 2024, il était troisième en sièges (33), derrière GERB-SDS (66) et PP-DB (36).",
      en: "Bulgaria: Vazrazhdane was described as the country's second political force before the April 2026 legislative election, on its profile and on the election entry. At the October 2024 election it came third in seats (33), behind GERB-SDS (66) and PP-DB (36).",
    },
    source: {
      name: "Wikipedia — October 2024 Bulgarian parliamentary election",
      url: "https://en.wikipedia.org/wiki/October_2024_Bulgarian_parliamentary_election",
      accessedOn: '2026-12-15',
    },
  },
  {
    id: '2026-10-21-us-2024',
    date: '2026-10-21',
    kind: 'correction',
    page: '/partis/gop-trump',
    summary: {
      fr: "États-Unis : les élections au Congrès de novembre 2024 étaient présentées comme « de mi-mandat » ; elles se sont tenues le même jour que l'élection présidentielle. Le nombre de sièges et les résultats ne changent pas.",
      en: "United States: the congressional elections of November 2024 were described as \"midterm\" elections; they were held on the same day as the presidential election. The seat counts and results are unchanged.",
    },
    source: {
      name: 'Ballotpedia — Election results, 2024: U.S. Congress',
      url: 'https://ballotpedia.org/Election_results,_2024:_U.S._Congress',
      accessedOn: '2026-09-10',
    },
  },
  {
    id: '2026-10-21-mi-hazank-2026',
    date: '2026-10-21',
    kind: 'correction',
    page: '/partis/mi-hazank',
    summary: {
      fr: "Mi Hazánk et législatives hongroises de 2026 : le parti conserve ses 6 sièges de 2022, et ne « recule » pas de 7 à 6 ; ses scores vont de 5,6 à 5,9 % selon le mode de scrutin, et non jusqu'à 6,2 % ; le Fidesz a obtenu 52 sièges, et non 55, comme la fiche l'indiquait encore.",
      en: "Mi Hazánk and the 2026 Hungarian election: the party kept its 6 seats from 2022 and did not \"fall\" from 7 to 6; its share ranges from 5.6% to 5.9% depending on the ballot, not up to 6.2%; Fidesz won 52 seats, not 55 as the profile still said.",
    },
    source: {
      name: 'Wikipedia — 2026 Hungarian parliamentary election',
      url: 'https://en.wikipedia.org/wiki/2026_Hungarian_parliamentary_election',
      accessedOn: '2026-10-21',
    },
  },
  {
    id: '2026-10-21-manifestations-uk',
    date: '2026-10-21',
    kind: 'correction',
    page: '/actualites',
    summary: {
      fr: "Manifestations britanniques contre les hôtels de demandeurs d'asile : l'entrée reposait sur la seule organisation militante HOPE not hate ; elle cite désormais une source générale, et le décompte de HOPE not hate lui est attribué. L'affirmation qu'aucune organisation ne pilotait le mouvement est retirée. La décision de justice est précisée : injonction accordée par la Haute Cour le 19 août 2025, annulée par la Cour d'appel le 29 août, et non « par le gouvernement britannique ».",
      en: "UK protests against asylum hotels: the entry rested solely on the campaigning organisation HOPE not hate; it now cites a general source, and HOPE not hate's count is attributed to it. The claim that no single organisation led the movement is withdrawn. The court decision is stated precisely: an injunction granted by the High Court on 19 August 2025 and overturned by the Court of Appeal on 29 August, not \"by the British government\".",
    },
    source: {
      name: "Wikipedia — United Kingdom anti-immigration protests (2025–present)",
      url: "https://en.wikipedia.org/wiki/United_Kingdom_anti-immigration_protests_(2025%E2%80%93present)",
      accessedOn: "2026-10-21",
    },
  },
  {
    id: '2026-10-21-afrikaners',
    date: '2026-10-21',
    kind: 'correction',
    page: '/actualites',
    summary: {
      fr: "Réfugiés afrikaners : les chiffres « plus de 4 500 admis entre octobre 2025 et avril 2026, près des trois quarts des 6 069 réfugiés admis » n'ont pas pu être revérifiés ; ils sont remplacés par le chiffre gouvernemental cité par Reuters (environ 6 000 Sud-Africains blancs admis fin avril 2026). Le taux de 63 % d'Afrikaners sans emploi, sans auteur identifié, est retiré.",
      en: "Afrikaner refugees: the figures \"more than 4,500 admitted between October 2025 and April 2026, nearly three quarters of the 6,069 refugees admitted\" could not be re-checked; they are replaced by the government figure reported by Reuters (about 6,000 white South Africans admitted by the end of April 2026). The 63% unemployment rate among Afrikaners, with no identified author, is withdrawn.",
    },
    source: {
      name: "Reuters via TimesLIVE — Trump raises refugee cap to admit more white South Africans",
      url: "https://www.timeslive.co.za/news/world/2026-05-26-trump-raises-refugee-cap-to-admit-more-white-south-africans/",
      accessedOn: "2026-10-21",
    },
  },
  {
    id: '2026-10-21-self-deportation',
    date: '2026-10-21',
    kind: 'correction',
    page: '/legislation',
    summary: {
      fr: "Programme américain de « self-deportation » : les chiffres « 605 000 expulsions et 1,9 million de départs volontaires », chiffres du DHS présentés sans attribution (via le Washington Times), sont retirés. L'« objectif de plus de 200 000 départs » était une projection tirée de données internes. L'entrée cite désormais ces données, attribuées : environ 132 000 départs au 16 juillet 2026 selon Axios.",
      en: "US \"self-deportation\" programme: the figures \"605,000 deportations and 1.9 million voluntary departures\", DHS figures presented without attribution (via the Washington Times), are withdrawn. The \"target of more than 200,000 departures\" was a projection from internal data. The entry now cites that data, attributed: about 132,000 departures by 16 July 2026 according to Axios.",
    },
    source: {
      name: "Axios — How Trump's \"self-deportation\" push has ramped up",
      url: "https://www.axios.com/2026/07/28/trump-self-deportation-ice",
      accessedOn: "2026-10-21",
    },
  },
  {
    id: '2026-10-21-danemark-paradigme',
    date: '2026-10-21',
    kind: 'correction',
    page: '/legislation',
    summary: {
      fr: "Danemark, « changement de paradigme » de 2019 : trois affirmations absentes des sources citées sont retirées (« 114 restrictions votées cette année-là », « 95 % des déboutés effectivement éloignés », prestations « rebaptisées aide au retour »). « Plus bas niveau depuis quarante ans » est remplacé par la donnée attribuée à la BBC (plus bas niveau depuis les années 1980, au début de 2025). L'objectif « zéro demandeur d'asile » a été annoncé par le gouvernement, et non par « sa ministre de l'Immigration ».",
      en: "Denmark, 2019 \"paradigm shift\": three claims absent from the cited sources are withdrawn (\"114 restrictions passed that year\", \"95% of rejected applicants actually removed\", benefits \"renamed return aid\"). \"Lowest level in forty years\" is replaced by the figure attributed to the BBC (lowest level since the 1980s, in early 2025). The \"zero asylum seekers\" goal was announced by the government, not by \"its immigration minister\".",
    },
    source: {
      name: "Wikipedia — Immigration policy of Mette Frederiksen",
      url: "https://en.wikipedia.org/wiki/Immigration_policy_of_Mette_Frederiksen",
      accessedOn: "2026-10-21",
    },
  },
  {
    id: '2026-10-21-suede-aide-retour',
    date: '2026-10-21',
    kind: 'correction',
    page: '/legislation',
    summary: {
      fr: "Suède, aide au retour volontaire : le coût « d'environ 2,5 milliards de couronnes sur trois ans » et la date d'adoption « 30 octobre 2025 », absents des sources officielles, sont retirés. L'entrée cite le communiqué de Migrationsverket du 31 octobre 2025.",
      en: "Sweden, voluntary return grant: the cost \"about 2.5 billion kronor over three years\" and the adoption date \"30 October 2025\", absent from the official sources, are withdrawn. The entry cites the Migrationsverket notice of 31 October 2025.",
    },
    source: {
      name: "Migrationsverket — Återvandringsbidraget höjs den 1 januari 2026",
      url: "https://www.migrationsverket.se/nyhetsarkiv/nyhetsarkiv/2025-10-31-atervandringsbidraget-hojs-den-1-januari-2026.html",
      accessedOn: "2026-10-21",
    },
  },
  {
    id: '2026-10-21-dansk-folkeparti',
    date: '2026-10-21',
    kind: 'correction',
    page: '/partis/dansk-folkeparti',
    summary: {
      fr: "Dansk Folkeparti : en 2026, le parti fait plus que tripler son score (de 2,6 % à 9,1 %), et non « quasiment ». La condition de participation au gouvernement prêtée à Morten Messerschmidt, rapportée par un seul média militant et non confirmée ailleurs, est retirée. Les résultats citent désormais une source générale.",
      en: "Danish People's Party: in 2026 the party more than tripled its share (from 2.6% to 9.1%), not \"nearly\". The condition for joining a government attributed to Morten Messerschmidt, reported by a single campaigning outlet and not confirmed elsewhere, is withdrawn. The results now cite a general source.",
    },
    source: {
      name: "Wikipedia — 2026 Danish general election",
      url: "https://en.wikipedia.org/wiki/2026_Danish_general_election",
      accessedOn: "2026-10-21",
    },
  },
  {
    id: '2026-10-21-mi-hazank-2022',
    date: '2026-10-21',
    kind: 'correction',
    page: '/partis/mi-hazank',
    summary: {
      fr: "Mi Hazánk : 6 sièges et 5,88 % des voix de liste aux législatives de 2022, et non 7 sièges et 6,17 %, chiffres repris d'une organisation de défense des droits des Roms.",
      en: "Mi Hazánk: 6 seats and 5.88% of the list vote in the 2022 legislative election, not 7 seats and 6.17%, figures taken from a Roma rights organisation.",
    },
    source: {
      name: "Wikipedia — 2022 Hungarian parliamentary election",
      url: "https://en.wikipedia.org/wiki/2022_Hungarian_parliamentary_election",
      accessedOn: "2026-10-21",
    },
  },
  {
    id: '2026-10-21-liens-morts',
    date: '2026-10-21',
    kind: 'correction',
    page: '/partis',
    summary: {
      fr: "Liens : les sources européennes de dix fiches pointaient vers un site qui refuse désormais toute connexion ; elles citent le site officiel des résultats du Parlement européen. Six sites officiels de partis ont changé d'adresse, et dix-huit comptes X cités n'existaient pas : sept ont été remplacés par le compte publié sur le site du parti, les onze autres retirés faute de compte vérifiable. Quatre articles disparus ont été remplacés.",
      en: "Links: the European sources of ten entries pointed to a site that now refuses connections; they cite the European Parliament official results site instead. Six party websites have moved, and eighteen cited X accounts did not exist: seven were replaced by the account published on the party website, the other eleven removed for want of a verifiable account. Four vanished articles were replaced.",
    },
  },
  {
    id: '2026-10-21-eurodeputes',
    date: '2026-10-21',
    kind: 'correction',
    page: '/partis/perussuomalaiset',
    summary: {
      fr: "Vrais Finlandais : 1 eurodéputé élu en 2024, et non 2. Lega : 7 eurodéputés aujourd'hui, et non 8, Roberto Vannacci siégeant depuis 2026 avec Futuro Nazionale au groupe ESN.",
      en: "Finns Party: 1 MEP elected in 2024, not 2. Lega: 7 MEPs today, not 8, as Roberto Vannacci has sat with Futuro Nazionale in the ESN group since 2026.",
    },
    source: {
      name: "Parlement européen — résultats des élections européennes 2024, Finlande",
      url: 'https://results.elections.europa.eu/en/national-results/finland/2024-2029/',
      accessedOn: '2026-10-21',
    },
  },
  {
    id: '2026-10-21-udc-2023',
    date: '2026-10-21',
    kind: 'correction',
    page: '/elections',
    summary: {
      fr: "Élections fédérales suisses de 2023 : l'UDC a obtenu 27,9 % des voix, et non 28,6 %.",
      en: "2023 Swiss federal election: the SVP won 27.9% of the vote, not 28.6%.",
    },
    source: {
      name: "Wikipedia — 2023 Swiss federal election",
      url: 'https://en.wikipedia.org/wiki/2023_Swiss_federal_election',
      accessedOn: '2026-10-21',
    },
  },
  {
    id: '2026-10-21-afd-implantation',
    date: '2026-10-21',
    kind: 'correction',
    page: '/partis/afd',
    summary: {
      fr: "AfD : la fiche parlait de « victoires régionales » en Rhénanie-Palatinat et au Bade-Wurtemberg, où le parti a obtenu 19,5 % et 18,8 % (troisième place). Le score de 12,2 % aux municipales bavaroises de 2026, sans source vérifiable, est retiré ; celui de la Hesse (14,8 %, résultat provisoire) est sourcé. Hannes Loth est le premier maire AfD élu à plein temps, pas le premier maire AfD.",
      en: "AfD: the entry spoke of \"regional victories\" in Rhineland-Palatinate and Baden-Württemberg, where the party won 19.5% and 18.8% (third place). The 12.2% figure for the 2026 Bavarian municipal elections, without a verifiable source, is removed; the Hesse figure (14.8%, provisional) is sourced. Hannes Loth is the first full-time AfD mayor, not the first AfD mayor.",
    },
    source: {
      name: "hessenschau — Vorläufiges Landesergebnis der Kommunalwahl",
      url: 'https://www.hessenschau.de/politik/kommunalwahlen/vorlaeufiges-landesergebnis-der-kommunalwahl-sieht-cdu-vor-spd-und-afd-v6,vorlaeufiges-ergebnis-kom-hessen-100.html',
      accessedOn: '2026-10-21',
    },
  },
  {
    id: '2026-10-21-remigration-non-etablie',
    date: '2026-10-21',
    kind: 'reclassement',
    page: '/partis',
    summary: {
      fr: "Republika (Slovaquie) et Borgernes Parti (Danemark) passent de « remigration » à « réduction » : aucune source accessible n'établit que le parti ou ses dirigeants emploient le terme. La source de Republika est inaccessible ; celle de Borgernes Parti ne mentionnait pas la remigration.",
      en: "Republika (Slovakia) and Borgernes Parti (Denmark) move from \"remigration\" to \"reduction\": no accessible source shows the party or its leaders using the word. The Republika source is unreachable; the Borgernes Parti source did not mention remigration.",
    },
  },
  {
    id: '2026-10-21-reverification-sources',
    date: '2026-10-21',
    kind: 'correction',
    page: '/partis',
    summary: {
      fr: "Revérification des 73 sources d'intention, de statut et de classification qui n'avaient pas de date de consultation. Les notes ne gardent plus que ce que leur source établit. Fratelli d'Italia et Lega : l'article cité ne décrivait pas les mesures attribuées ; les fiches citent désormais les textes en vigueur (loi italienne n° 14/2024, décret-loi n° 20/2023). Fidesz : les zones de transit, fermées en 2020, étaient présentées comme en vigueur. One Nation : les chiffres de 570 000 et de 75 000 expulsions ne figuraient pas dans la source. FPÖ : « Remigration » relève du vocabulaire d'Herbert Kickl, pas du programme. SD, PiS, SNS, Domovinski pokret, Vrais Finlandais : dates, coûts ou dispositifs non établis par la source, remplacés par les textes officiels. Vingt sources inaccessibles sont désormais marquées « non vérifié » sur les fiches.",
      en: "Re-check of the 73 intention, status and classification sources that had no consultation date. Notes now keep only what their source establishes. Fratelli d'Italia and Lega: the cited article did not describe the measures attributed to them; the entries now cite the laws in force (Italian Law 14/2024, Decree-Law 20/2023). Fidesz: transit zones, closed in 2020, were presented as in force. One Nation: the 570,000 and 75,000-deportation figures were not in the source. FPÖ: \"Remigration\" is Herbert Kickl's vocabulary, not the programme's. SD, PiS, SNS, Domovinski pokret, Finns Party: dates, costs or measures not established by the source, replaced by official texts. Twenty unreachable sources are now marked \"not checked\" on the entries.",
    },
  },
  {
    id: '2026-10-20-registres-non-consultes',
    date: '2026-10-20',
    kind: 'correction',
    page: '/partis',
    summary: {
      fr: "Statut « programme » : la mention « aucune loi promulguée » a été retirée de quinze fiches dont le registre parlementaire n'a pas pu être consulté (Allemagne, Australie, Chypre, Croatie, Grèce, Hongrie, Luxembourg, Portugal, Roumanie, Slovaquie, Tchéquie). Ces fiches, comme celles de Vlaams Belang et de New Zealand First, indiquent désormais que leur statut reste à vérifier.",
      en: "\"Programme\" status: the words \"no law enacted\" were removed from fifteen entries whose parliamentary register could not be consulted (Germany, Australia, Cyprus, Croatia, Greece, Hungary, Luxembourg, Portugal, Romania, Slovakia, Czechia). These entries, like those of Vlaams Belang and New Zealand First, now state that their status remains to be checked.",
    },
  },
  {
    id: '2026-10-20-gouvernement-mesures-en-vigueur',
    date: '2026-10-20',
    kind: 'reclassement',
    page: '/methodologie',
    summary: {
      fr: "Méthodologie : une mesure compte pour un parti si elle a été adoptée quand il avait des ministres, ou si elle figure dans un accord de soutien écrit qu'il a signé, et tant qu'elle reste en vigueur. FrP (exigence d'âge de 24 ans pour le regroupement familial, loi de 2016), FPÖ (saisie de l'argent liquide et lecture des téléphones des demandeurs d'asile, loi de 2018) et DF (loi dite du « changement de paradigme » de 2019, issue de son accord budgétaire) passent de « programme » à « mesures concrètes ».",
      en: "Methodology: a measure counts for a party if it was adopted while the party held ministries, or if it appears in a written support agreement the party signed, for as long as it stays in force. FrP (24-year age rule for family reunification, 2016 law), FPÖ (seizure of cash and reading of asylum seekers' phones, 2018 law) and DF (the 2019 \"paradigm shift\" law, from its budget agreement) move from \"programme\" to \"concrete measures\".",
    },
    source: {
      name: "Folketinget — L 140 (2018-19)",
      url: "https://oda.ft.dk/api/Sag(78454)?$format=json",
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-20-vazrazhdane-loi-2024',
    date: '2026-10-20',
    kind: 'correction',
    page: '/partis/vazrazhdane',
    summary: {
      fr: "Vazrazhdane : la fiche affirmait qu'aucune loi du parti n'avait été promulguée. Le Parlement bulgare a adopté le 7 août 2024 un amendement de Vazrazhdane à la loi sur l'éducation, sans rapport avec l'immigration. La fiche précise désormais qu'aucun projet de loi sur les étrangers n'a été déposé par ses députés depuis 2026.",
      en: "Vazrazhdane: the entry said no law of the party had been enacted. The Bulgarian parliament adopted a Vazrazhdane amendment to the education law on 7 August 2024, unrelated to immigration. The entry now states that its MPs have filed no bill on foreigners since 2026.",
    },
    source: {
      name: "RFE/RL — Bulgarian Parliament Adopts Amendment Banning LGBT \"Promotion\" In Schools",
      url: "https://www.rferl.org/a/bulgaria-lgbt-sexual-orientation-amendment-schools/33069623.html",
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-20-retrait-independent-ireland',
    date: '2026-10-20',
    kind: 'retrait',
    page: '/partis',
    summary: {
      fr: "Retrait de la fiche Independent Ireland. Le parti ne remplit aucun des deux critères d'inclusion : The PopuList 4.0 le code populiste mais pas d'extrême droite, et son programme soutient l'immigration légale sans demander de la réduire ; ses propositions portent sur l'asile et l'expulsion des étrangers condamnés.",
      en: "Independent Ireland entry withdrawn. The party meets neither inclusion criterion: The PopuList 4.0 codes it populist but not far right, and its programme supports legal immigration without calling for less of it; its proposals concern asylum and deporting convicted foreigners.",
    },
    source: {
      name: "Independent Ireland — Immigration (programme du parti)",
      url: 'https://www.independentireland.ie/immigration',
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-20-retrait-la-libertad-avanza',
    date: '2026-10-20',
    kind: 'retrait',
    page: '/partis',
    summary: {
      fr: "Retrait de la fiche La Libertad Avanza. Elle avait été incluse pour les décrets migratoires du gouvernement Milei, critère qui ne figure pas dans la méthodologie. Aucun jeu de données de référence ne code le parti, et sa plateforme électorale nationale de 2023 ne demande pas de réduire l'immigration : elle vise l'entrée des étrangers ayant des antécédents pénaux et l'expulsion de ceux qui commettent des délits. Les élections argentines restent suivies dans le calendrier.",
      en: "La Libertad Avanza entry withdrawn. It had been included for the Milei government's migration decrees, a criterion the methodology does not contain. No reference dataset codes the party, and its 2023 national election platform does not call for less immigration: it targets the entry of foreigners with criminal records and the deportation of those who commit offences. Argentine elections remain in the calendar.",
    },
    source: {
      name: "La Libertad Avanza — Bases de acción política y plataforma electoral nacional 2023 (copie déposée par le Partido Renovador Federal, Jujuy)",
      url: 'https://media-front.elmostrador.cl/2023/11/JUJUY-79-PARTIDO-RENOVADOR-FEDERAL-PLATAFORMA-LA-LIBERTAD-AVANZA.pdf',
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-20-mesures-concretes-definition',
    date: '2026-10-20',
    kind: 'reclassement',
    page: '/methodologie',
    summary: {
      fr: "Méthodologie : « mesures concrètes » désigne désormais un texte adopté ou une mesure en vigueur. Une proposition de loi déposée mais non adoptée, ou une résolution non contraignante, laisse la fiche en « programme ». Vox, Vlaams Belang et Konfederacja, classés en « mesures concrètes » pour des textes de ce type, passent en « programme ». Le SDS slovène aussi : les éléments cités (une lettre européenne, un bureau annoncé) ne sont pas des textes adoptés.",
      en: "Methodology: \"concrete measures\" now means an adopted text or a measure in force. A bill filed but not adopted, or a non-binding resolution, leaves the entry at \"programme\". Vox, Vlaams Belang and Konfederacja, tagged \"concrete measures\" for texts of that kind, move to \"programme\". So does the Slovenian SDS: the items cited (a European letter, an announced office) are not adopted texts.",
    },
  },
  {
    id: '2026-10-20-konfederacja-caution',
    date: '2026-10-20',
    kind: 'correction',
    page: '/partis/konfederacja',
    summary: {
      fr: "Konfederacja : la fiche évoquait une proposition de loi visant à supprimer un « système de caution » pour demandeurs d'asile, système dont l'existence n'a pas pu être établie (retiré de la page Législation le 5 octobre), et la page citée ne répond plus. Le registre du Sejm montre un projet de résolution du 6 février 2025 contre le pacte européen sur la migration et l'asile.",
      en: "Konfederacja: the entry mentioned a bill to abolish a \"bail system\" for asylum seekers, a system whose existence could not be established (removed from the Legislation page on 5 October), and the cited page no longer responds. The Sejm register shows a draft resolution of 6 February 2025 against the EU Pact on Migration and Asylum.",
    },
    source: {
      name: "Sejm — impression n° 1043",
      url: 'https://api.sejm.gov.pl/sejm/term10/prints/1043/1043.pdf',
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-20-pvv-asielwetten',
    date: '2026-10-20',
    kind: 'correction',
    page: '/partis/pvv',
    summary: {
      fr: "PVV : la fiche disait que la loi d'urgence sur l'asile n'avait jamais été votée et que son sort restait incertain. Le Sénat l'a rejetée le 21 avril 2026 ; il a adopté le même jour la loi sur le double statut d'asile, déposée par la ministre PVV Marjolein Faber, qui fonde désormais le statut « mesures concrètes ».",
      en: "PVV: the entry said the emergency asylum law had never been voted on and its fate was uncertain. The Senate rejected it on 21 April 2026; the same day it adopted the two-status asylum law, filed by PVV minister Marjolein Faber, which now supports the \"concrete measures\" status.",
    },
    source: {
      name: "Eerste Kamer — Senaat verwerpt strafbaarstelling illegaliteit, stemt in met tweestatusstelsel",
      url: 'https://www.eerstekamer.nl/nieuws/20260421/senaat_verwerpt_strafbaarstelling',
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-20-alliance-nationale-plan',
    date: '2026-10-20',
    kind: 'correction',
    page: '/partis/nacionala-apvieniba',
    summary: {
      fr: "Alliance nationale (Lettonie) : la fiche annonçait l'adoption d'un plan de restriction de l'immigration pour la mi-septembre 2026. Le Conseil des ministres l'a approuvé le 22 septembre 2026 ; la fiche cite désormais cette décision.",
      en: "National Alliance (Latvia): the entry announced the adoption of an immigration restriction plan for mid-September 2026. The Cabinet approved it on 22 September 2026; the entry now cites that decision.",
    },
    source: {
      name: "LV portāls — 22 septembre 2026",
      url: 'https://lvportals.lv/dienaskartiba/394845-valdiba-atbalsta-iekslietu-ministrijas-sagatavoto-visaptveroso-imigracijas-ierobezosanas-planu-2026',
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-20-critere-remigration-b',
    date: '2026-10-20',
    kind: 'reclassement',
    page: '/methodologie',
    summary: {
      fr: "Méthodologie : le critère « politique équivalente » du tag « remigration » vise désormais les départs de personnes en séjour régulier. L'expulsion de personnes en situation irrégulière, même chiffrée, relève de la réduction : Reform UK et One Nation restent en « réduction ». Le Parti républicain garde le tag « remigration », désormais au titre de l'usage du terme par son administration et non plus des départs « volontaires » de migrants en situation irrégulière.",
      en: "Methodology: the \"equivalent policy\" criterion of the \"remigration\" tag now covers departures of people with legal residence. Deporting people without legal status, even with a numeric target, counts as reduction: Reform UK and One Nation stay at \"reduction\". The Republican Party keeps the \"remigration\" tag, now because its administration uses the word rather than because of \"voluntary\" departures of undocumented migrants.",
    },
    source: {
      name: "NPR — 'Remigration,' once a fringe idea, becomes a mantra for the Trump administration",
      url: 'https://www.npr.org/2025/12/09/nx-s1-5630505/remigration-once-a-fringe-idea-becomes-a-mantra-for-the-trump-administration',
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-20-sources-classification',
    date: '2026-10-20',
    kind: 'correction',
    page: '/partis',
    summary: {
      fr: "Sources de classification : 39 fiches renvoyaient à la page d'accueil de The PopuList ou du Manifesto Project, sans désigner d'entrée. Chaque fiche couverte par The PopuList 4.0 (mai 2026) cite désormais l'entrée du parti et son codage ; hors d'Europe, la fiche cite l'entrée ParlGov ou le document sur lequel repose l'inclusion.",
      en: "Classification sources: 39 entries linked to the home page of The PopuList or the Manifesto Project without naming an entry. Every party coded by The PopuList 4.0 (May 2026) now cites its record and coding; outside Europe, the entry cites the ParlGov record or the document the inclusion rests on.",
    },
    source: {
      name: "The PopuList 4.0 (CSV)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-20-classification-hors-europe',
    date: '2026-10-20',
    kind: 'correction',
    page: '/partis',
    summary: {
      fr: "One Nation, le Parti populaire du Canada et New Zealand First étaient présentés comme classés par The PopuList, qui ne couvre que l'Europe. ParlGov range One Nation et le PPC dans la famille « Right-wing », New Zealand First dans la famille « Conservative ».",
      en: "One Nation, the People's Party of Canada and New Zealand First were presented as classified by The PopuList, which only covers Europe. ParlGov places One Nation and the PPC in the \"Right-wing\" family and New Zealand First in the \"Conservative\" family.",
    },
    source: {
      name: "ParlGov 2024 — New Zealand First Party",
      url: 'https://parlgov.fly.dev/data/parties/nzl/891/',
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-20-classification-populistes',
    date: '2026-10-20',
    kind: 'correction',
    page: '/partis',
    summary: {
      fr: "Independent Ireland et Miðflokkurinn étaient présentés comme classés à la droite radicale : The PopuList 4.0 les code populistes, mais pas d'extrême droite. Sanseitō : la fiche affirmait que ParlGov ne couvre pas le Japon ; ParlGov couvre le Japon mais ne code pas ce parti.",
      en: "Independent Ireland and Miðflokkurinn were presented as classified radical right: The PopuList 4.0 codes them populist but not far right. Sanseitō: the entry said ParlGov does not cover Japan; ParlGov covers Japan but has no record for this party.",
    },
    source: {
      name: "The PopuList 4.0 (CSV)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-20-udr-conseil-etat',
    date: '2026-10-20',
    kind: 'correction',
    page: '/partis/udr',
    summary: {
      fr: "UDR : le recours contre son classement dans le bloc « extrême droite » pour les municipales de 2026 a été rejeté par le Conseil d'État le 27 février 2026, et non par le Conseil constitutionnel. La mention de la nuance « UXD », non vérifiée pour ce scrutin, est retirée.",
      en: "UDR: its challenge to being placed in the \"far right\" bloc for the 2026 municipal elections was rejected by the Conseil d'État on 27 February 2026, not by the Constitutional Council. The mention of the \"UXD\" label, unverified for that election, has been removed.",
    },
    source: {
      name: "Le Monde du droit — Municipales : LFI à l'extrême-gauche, UDR à l'extrême-droite",
      url: 'https://www.lemondedudroit.fr/public/282-droit-public-general/103261-municipales-lfi-a-l-extreme-gauche-udr-a-l-extreme-droite.html',
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-20-programmes-sources',
    date: '2026-10-20',
    kind: 'correction',
    page: '/partis',
    summary: {
      fr: "Programmes cités sans document : les intentions du RN, de Reform UK, de l'UDC, du SPD tchèque et d'EKRE, et les statuts d'action de l'UDC et du FPÖ, renvoient désormais à un document ou à un compte rendu précis. Ont été retirées les affirmations absentes de ces documents : objectif de « migration nette zéro » (Reform UK), « préférence nationale à l'embauche » (UDC), « arrêt » ou « limitation stricte » de l'immigration extra-européenne (SPD, EKRE), suspension de l'asile par « loi d'urgence » (FPÖ), « réduction drastique de l'immigration légale » (RN) et rejet du terme « remigration » attribué à Jordan Bardella, faute de source.",
      en: "Programmes cited without a document: the intentions of the RN, Reform UK, the SVP, the Czech SPD and EKRE, and the action statuses of the SVP and the FPÖ, now point to a specific document or report. Claims absent from those documents have been removed: a \"net zero migration\" target (Reform UK), \"national preference in hiring\" (SVP), \"stopping\" or \"strictly limiting\" non-European immigration (SPD, EKRE), suspending asylum by \"emergency law\" (FPÖ), \"drastic reduction of legal immigration\" (RN), and a rejection of the word \"remigration\" attributed to Jordan Bardella, for want of a source.",
    },
  },
  {
    id: '2026-10-20-chega-remigration',
    date: '2026-10-20',
    kind: 'reclassement',
    page: '/partis/chega',
    summary: {
      fr: "Chega : tag d'intention passé de « réduction » à « remigration », en application littérale de la méthodologie : le parti a inscrit un « Programme national de remigration » dans ses propositions pour le budget 2026.",
      en: "Chega: intention tag changed from \"reduction\" to \"remigration\", applying the methodology literally: the party put a \"National Remigration Programme\" in its 2026 budget proposals.",
    },
    source: {
      name: "Diário de Notícias — Aproximação do Chega ao grupo Reconquista leva tema da remigração ao Parlamento",
      url: 'https://www.dn.pt/sociedade/aproximao-do-chega-ao-grupo-reconquista-leva-tema-da-remigrao-ao-parlamento',
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-20-lega-remigration',
    date: '2026-10-20',
    kind: 'reclassement',
    page: '/partis/lega',
    summary: {
      fr: "Lega : tag d'intention passé de « réduction » à « remigration », en application littérale de la méthodologie : son groupe au conseil régional de Lombardie a présenté une motion sur la « remigrazione » en août 2026.",
      en: "Lega: intention tag changed from \"reduction\" to \"remigration\", applying the methodology literally: its group in the Lombardy regional council tabled a \"remigrazione\" motion in August 2026.",
    },
    source: {
      name: "Il Giornale — « Della Lega la proposta per la remigrazione »",
      url: 'https://www.ilgiornale.it/news/politica/della-lega-la-proposta-per-la-remigrazione/',
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-20-aur-remigration',
    date: '2026-10-20',
    kind: 'reclassement',
    page: '/partis/aur',
    summary: {
      fr: "AUR : tag d'intention passé de « réduction » à « remigration », en application littérale de la méthodologie : son président George Simion a présenté la remigration comme « une politique nécessaire » le 20 juin 2026.",
      en: "AUR: intention tag changed from \"reduction\" to \"remigration\", applying the methodology literally: its president George Simion called remigration \"a necessary policy\" on 20 June 2026.",
    },
    source: {
      name: "Realitatea — George Simion : Pentru milioane de europeni, remigrația a devenit o politică necesară",
      url: 'https://www.realitatea.net/stiri/politica/george-simion-pentru-milioane-de-europeni-remigratia-a-devenit-o-politica-necesara-snhudo',
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-20-suisse-initiative',
    date: '2026-10-20',
    kind: 'correction',
    page: '/actualites',
    summary: {
      fr: "Votation suisse du 14 juin 2026 : l'initiative s'intitulait « Pas de Suisse à 10 millions ! » et non « Stop à la surpopulation ! ». Elle a été rejetée par 54,8 % des votants ; le titre parlait d'un rejet « de justesse », inexact pour un écart de près de dix points.",
      en: 'Swiss vote of 14 June 2026: the initiative was titled "No to a 10-million Switzerland!", not "Stop overpopulation!". It was rejected by 54.8% of voters; the headline called it a "narrow" rejection, inaccurate for a margin of nearly ten points.',
    },
    source: {
      name: "RTS — Non à 54,8 % à l'initiative « Pas de Suisse à 10 millions »",
      url: 'https://www.rts.ch/info/suisse/2026/article/l-initiative-udc-pas-de-suisse-a-10-millions-rejetee-a-54-5-29273820.html',
      accessedOn: '2026-10-05',
    },
  },
  {
    id: '2026-10-20-orania-naissances',
    date: '2026-10-20',
    kind: 'correction',
    page: '/actualites',
    summary: {
      fr: "Orania : le titre annonçait un record de « taux de natalité » alors que la source rapporte un nombre de naissances (36 en 2025).",
      en: 'Orania: the headline announced a record "birth rate" whereas the source reports a number of births (36 in 2025).',
    },
    source: {
      name: "France 24 — South Africa's closed white enclave attracting Afrikaner youth",
      url: 'https://www.france24.com/en/live-news/20260604-south-africa-s-closed-white-enclave-attracting-afrikaner-youth',
      accessedOn: '2026-08-18',
    },
  },
  {
    id: '2026-10-20-hrvatski-suverenisti-split',
    date: '2026-10-20',
    kind: 'retrait',
    page: '/partis/hrvatski-suverenisti',
    summary: {
      fr: "Hrvatski suverenisti : retrait d'une phrase annonçant une coalition « Vukovarska koalicija » pour les élections de quartiers de Split du 27 septembre 2026. La source citée ne la mentionnait pas et ce nom de coalition n'a pu être retrouvé dans aucune source.",
      en: 'Hrvatski suverenisti: withdrawal of a sentence announcing a "Vukovarska koalicija" coalition for the Split district elections of 27 September 2026. The cited source did not mention it and the coalition name could not be found in any source.',
    },
  },
  {
    id: '2026-10-20-nz-first-date',
    date: '2026-10-20',
    kind: 'correction',
    page: '/partis/nz-first',
    summary: {
      fr: "NZ First : la fiche plaçait les élections générales néo-zélandaises en octobre 2026 ; elles sont fixées au 7 novembre 2026.",
      en: 'NZ First: the profile placed the New Zealand general election in October 2026; it is set for 7 November 2026.',
    },
    source: {
      name: 'Beehive.govt.nz — General election to be held 7 November',
      url: 'https://www.beehive.govt.nz/release/general-election-be-held-7-november',
      accessedOn: '2026-09-07',
    },
  },
  {
    id: '2026-10-20-afd-saxe-anhalt',
    date: '2026-10-20',
    kind: 'correction',
    page: '/actualites',
    summary: {
      fr: "Saxe-Anhalt : l'actualité donnait 44,4 % à l'AfD et 18,3 % à la « CDU/CSU », chiffres d'un article publié avant la fin du dépouillement, en contradiction avec la fiche du parti. Résultat publié : 43,8 % pour l'AfD, 17,2 % pour la CDU. La mention d'un sondage national INSA de septembre, introuvable, a été retirée.",
      en: 'Saxony-Anhalt: the news item gave the AfD 44.4% and the "CDU/CSU" 18.3%, figures from an article published before counting ended, contradicting the party profile. Published result: 43.8% for the AfD, 17.2% for the CDU. A reference to a September INSA national poll that could not be found was withdrawn.',
    },
    source: {
      name: "ZDFheute — Wahl in Sachsen-Anhalt : AfD liegt klar vor CDU",
      url: 'https://www.zdfheute.de/politik/deutschland/landtagswahl-sachsen-anhalt-wahlergebnisse-cdu-afd-schulze-siegmund-100.html',
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-20-cz-municipales',
    date: '2026-10-20',
    kind: 'retrait',
    page: '/elections',
    summary: {
      fr: "Élections tchèques d'octobre 2026 : la partie municipale de l'entrée a été retirée, faute de résultat consolidé vérifiable. Seul le résultat des sénatoriales est publié.",
      en: 'Czech elections of October 2026: the municipal part of the entry was withdrawn, as no consolidated result could be verified. Only the Senate result is published.',
    },
    source: {
      name: 'Wikipedia — 2026 Czech Senate election',
      url: 'https://en.wikipedia.org/wiki/2026_Czech_Senate_election',
      accessedOn: '2026-10-20',
    },
  },
  {
    id: '2026-10-05-afd-remigration',
    date: '2026-10-05',
    kind: 'reclassement',
    page: '/partis/afd',
    summary: {
      fr: "AfD : la fiche affirmait que le parti n'employait pas officiellement le terme « remigration ». Le congrès de Riesa l'a inscrit au programme électoral le 12 janvier 2025. Tag d'intention passé de « réduction » à « remigration ».",
      en: "AfD: the profile stated that the party did not officially use the term \"remigration\". The Riesa congress wrote it into the election programme on 12 January 2025. Intention tag changed from \"reduction\" to \"remigration\".",
    },
    source: {
      name: 'nd-aktuell — Bundestagswahl : AfD verabschiedet extrem rechtes Wahlprogramm',
      url: 'https://www.nd-aktuell.de/artikel/1188160.bundestagswahl-remigration-afd-verabschiedet-extrem-rechtes-wahlprogramm.html',
      accessedOn: '2026-10-05',
    },
  },
  {
    id: '2026-10-05-vox-remigration',
    date: '2026-10-05',
    kind: 'reclassement',
    page: '/partis/vox',
    summary: {
      fr: "Vox : tag d'intention passé de « réduction » à « remigration », en application littérale de la méthodologie (terme employé par le parti ou ses dirigeants) : des députés du parti ont présenté un projet de « remigración » le 8 juillet 2025. Le désaveu partiel de Santiago Abascal figure sur la fiche.",
      en: 'Vox: intention tag changed from "reduction" to "remigration", applying the methodology literally (term used by the party or its leaders): party MPs presented a "remigración" plan on 8 July 2025. Santiago Abascal\'s partial walk-back is recorded on the profile.',
    },
    source: {
      name: 'Euronews — Vox propone deportar de manera masiva a millones de inmigrantes',
      url: 'https://es.euronews.com/my-europe/2025/07/08/vox-propone-de-manera-abierta-deportar-de-manera-masiva-a-millones-de-inmigrantes',
      accessedOn: '2026-10-05',
    },
  },
  {
    id: '2026-10-05-vlaams-belang-remigration',
    date: '2026-10-05',
    kind: 'reclassement',
    page: '/partis/vlaams-belang',
    summary: {
      fr: "Vlaams Belang : tag d'intention passé de « réduction » à « remigration », en application littérale de la méthodologie : le parti a réclamé en 2021 une « Agence pour la remigration ».",
      en: 'Vlaams Belang: intention tag changed from "reduction" to "remigration", applying the methodology literally: in 2021 the party called for an "Agency for Remigration".',
    },
    source: {
      name: 'Wikipedia — Vlaams Belang',
      url: 'https://en.wikipedia.org/wiki/Vlaams_Belang',
      accessedOn: '2026-10-05',
    },
  },
  {
    id: '2026-10-05-reconquete-source',
    date: '2026-10-05',
    kind: 'correction',
    page: '/partis/reconquete',
    summary: {
      fr: "Reconquête : le tag « remigration » renvoyait à la page d'accueil du parti, sans citation. Il repose désormais sur la déclaration d'Éric Zemmour du 23 mars 2022 annonçant un « grand ministère de la remigration ».",
      en: 'Reconquête: the "remigration" tag linked to the party\'s homepage, with no quote. It now rests on Éric Zemmour\'s statement of 23 March 2022 announcing a "great ministry of remigration".',
    },
    source: {
      name: 'Public Sénat — Présidentielle 2022 : Éric Zemmour détaille son programme et assume le terme « remigration »',
      url: 'https://www.publicsenat.fr/actualites/non-classe/presidentielle-2022-eric-zemmour-detaille-son-programme-et-assume-le-terme',
      accessedOn: '2026-10-05',
    },
  },
  {
    id: '2026-10-05-pologne-caution',
    date: '2026-10-05',
    kind: 'retrait',
    page: '/legislation',
    summary: {
      fr: "Pologne : retrait d'une entrée décrivant un « système de caution pour demandeurs d'asile », dont aucune source n'a pu établir l'existence. Elle est remplacée par la loi du 26 mars 2025 permettant de suspendre le droit de demander l'asile.",
      en: 'Poland: withdrawal of an entry describing an "asylum seekers\' bail system" whose existence no source could establish. It is replaced by the law of 26 March 2025 allowing the right to claim asylum to be suspended.',
    },
    source: {
      name: 'Notes From Poland — Poland introduces law allowing suspension of asylum rights',
      url: 'https://notesfrompoland.com/2025/03/26/poland-introduces-law-allowing-suspension-of-asylum-rights/',
      accessedOn: '2026-10-05',
    },
  },
  {
    id: '2026-10-05-statuts-legislatifs',
    date: '2026-10-05',
    kind: 'correction',
    page: '/legislation',
    summary: {
      fr: "Le décret présidentiel américain 14160, invalidé par la Cour suprême le 30 juin 2026, et le Safety of Rwanda Act britannique, abrogé le 2 décembre 2025, s'affichaient comme « promulgués ». Les statuts « invalidée par la justice » et « abrogée » ont été créés.",
      en: 'US Executive Order 14160, struck down by the Supreme Court on 30 June 2026, and the UK Safety of Rwanda Act, repealed on 2 December 2025, were displayed as "enacted". The statuses "struck down by a court" and "repealed" were created.',
    },
    source: {
      name: 'Wikipedia — Safety of Rwanda (Asylum and Immigration) Act 2024',
      url: 'https://en.wikipedia.org/wiki/Safety_of_Rwanda_(Asylum_and_Immigration)_Act_2024',
      accessedOn: '2026-10-05',
    },
  },
  {
    id: '2026-10-05-save-europe-act',
    date: '2026-10-05',
    kind: 'correction',
    page: '/actualites',
    summary: {
      fr: "Save Europe Act : l'actualité présentait comme une initiative citoyenne européenne en cours un projet dont la Commission a refusé l'enregistrement le 22 juillet 2026. Les signatures recueillies depuis relèvent d'une pétition sans valeur juridique. La source partisane unique a été remplacée.",
      en: 'Save Europe Act: the news item presented as an ongoing European citizens\' initiative a proposal whose registration the Commission refused on 22 July 2026. Signatures gathered since belong to a petition with no legal effect. The single partisan source was replaced.',
    },
    source: {
      name: 'InfoMigrants — European Commission rejects registration of citizens initiative to suspend migration channels',
      url: 'https://www.infomigrants.net/en/post/72641/european-commission-rejects-registration-of-citizens-initiatve-to-suspend-migration-channels',
      accessedOn: '2026-10-05',
    },
  },
  {
    id: '2026-10-05-sd-source',
    date: '2026-10-05',
    kind: 'correction',
    page: '/partis/sverigedemokraterna',
    summary: {
      fr: "Sverigedemokraterna : le statut électoral, qui décrit le scrutin du 13 septembre 2026, citait un communiqué gouvernemental de mai 2026. Il cite désormais les résultats de l'élection.",
      en: 'Sweden Democrats: the electoral status, which describes the election of 13 September 2026, cited a government press release from May 2026. It now cites the election results.',
    },
    source: {
      name: 'Wikipedia — 2026 Swedish general election',
      url: 'https://en.wikipedia.org/wiki/2026_Swedish_general_election',
      accessedOn: '2026-10-05',
    },
  },
  {
    id: '2026-10-05-accroches-pays',
    date: '2026-10-05',
    kind: 'correction',
    page: '/partis',
    summary: {
      fr: "Bandeaux pays : six accroches inexactes ou partiales ont été corrigées (Allemagne, Suède, Suisse, Pays-Bas, Pologne, Estonie). Toutes les accroches ont ensuite été supprimées le 20 octobre 2026.",
      en: 'Country banners: six inaccurate or one-sided taglines were corrected (Germany, Sweden, Switzerland, Netherlands, Poland, Estonia). All taglines were then removed on 20 October 2026.',
    },
  },
  {
    id: '2026-09-15-fpo-2019',
    date: '2026-09-15',
    kind: 'correction',
    page: '/partis/fpo',
    summary: {
      fr: 'FPÖ : 31 sièges et 16,17 % aux législatives de 2019, et non 30 sièges et 16,2 %.',
      en: 'FPÖ: 31 seats and 16.17% in the 2019 legislative election, not 30 seats and 16.2%.',
    },
    source: {
      name: 'Wikipedia — 2019 Austrian legislative election',
      url: 'https://en.wikipedia.org/wiki/2019_Austrian_legislative_election',
      accessedOn: '2026-09-15',
    },
  },
  {
    id: '2026-09-15-lla-2023',
    date: '2026-09-15',
    kind: 'correction',
    page: '/partis',
    summary: {
      fr: 'La Libertad Avanza : 35 sièges remportés aux élections de 2023, et non 37. Les chiffres plus élevés correspondent au bloc parlementaire après ralliements de députés alliés.',
      en: 'La Libertad Avanza: 35 seats won in the 2023 election, not 37. Higher figures are the size of the parliamentary bloc after allied deputies joined.',
    },
    source: {
      name: 'Wikipedia — 2023 Argentine general election',
      url: 'https://en.wikipedia.org/wiki/2023_Argentine_general_election',
      accessedOn: '2026-09-15',
    },
  },
  {
    id: '2026-09-15-fidesz-2026',
    date: '2026-09-15',
    kind: 'correction',
    page: '/partis/fidesz',
    summary: {
      fr: 'Fidesz : 52 sièges et 38,61 % aux législatives du 12 avril 2026, et non 55 sièges et 37 %, chiffres repris d\'un direct de soirée électorale. Sur la même élection, Mi Hazánk ne « faisait pas son entrée » au Parlement : il y siégeait déjà et recule de 7 à 6 sièges.',
      en: 'Fidesz: 52 seats and 38.61% in the legislative election of 12 April 2026, not 55 seats and 37%, figures taken from an election-night live blog. In the same election, Mi Hazánk did not "enter" parliament: it already sat there and fell from 7 to 6 seats.',
    },
    source: {
      name: 'Wikipedia — 2026 Hungarian parliamentary election',
      url: 'https://en.wikipedia.org/wiki/2026_Hungarian_parliamentary_election',
      accessedOn: '2026-09-15',
    },
  },
  {
    id: '2026-09-15-locales-anglaises',
    date: '2026-09-15',
    kind: 'correction',
    page: '/elections',
    summary: {
      fr: "Élections locales anglaises de mai 2026 : Reform UK a gagné 1 451 sièges et 14 conseils, et non « plus de 1 000 » sièges et « une dizaine » de conseils, chiffres repris d'un direct de soirée électorale.",
      en: 'English local elections of May 2026: Reform UK gained 1,451 seats and 14 councils, not "more than 1,000" seats and "about ten" councils, figures taken from an election-night live blog.',
    },
    source: {
      name: 'Wikipedia — 2026 United Kingdom local elections',
      url: 'https://en.wikipedia.org/wiki/2026_United_Kingdom_local_elections',
      accessedOn: '2026-09-15',
    },
  },
  {
    id: '2026-09-15-pis-referendum',
    date: '2026-09-15',
    kind: 'correction',
    page: '/partis/pis',
    summary: {
      fr: 'PiS : participation de 40,91 % au référendum du 15 octobre 2023, et non 40 %.',
      en: 'PiS: turnout of 40.91% in the referendum of 15 October 2023, not 40%.',
    },
    source: {
      name: 'Wikipedia — 2023 Polish referendum',
      url: 'https://en.wikipedia.org/wiki/2023_Polish_referendum',
      accessedOn: '2026-09-15',
    },
  },
];
