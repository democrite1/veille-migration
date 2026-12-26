import type { Party } from './types';

/**
 * Seed data. Each fact carries its own source per the site's editorial rule:
 * no unsourced classification. Verified against sources on 2026-08-18.
 * This file is the local stand-in for the `parties` + `classifications` Supabase
 * tables until the daily fetch pipeline (see /scripts/fetch) is connected to a
 * live project.
 */
export const parties: Party[] = [
  {
    slug: 'rassemblement-national',
    name: 'Rassemblement National (RN)',
    countryCode: 'FR',
    positioning: 'National-populiste, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Premier groupe de l'Assemblée nationale : 120 députés, dont 3 apparentés, contre 126 au début de la législature, en juillet 2024. Depuis les élections sénatoriales du 27 septembre 2026, le parti a pour la première fois un groupe au Sénat, « Union nationale pour les territoires », formé avec l'UDR et présidé par Edwige Diaz (15 sénateurs). Marine Le Pen a été condamnée en appel le 7 juillet 2026 pour détournement de fonds publics, dans l'affaire des assistants parlementaires européens du Front National. La part ferme de son inéligibilité (15 mois) est déjà purgée : elle peut se présenter en 2027. La Cour de cassation devrait examiner son pourvoi le 4 mars 2027.",
    electoralStatusSource: {
      name: "Assemblée nationale — effectif des groupes politiques",
      url: "https://www2.assemblee-nationale.fr/instances/liste/groupes_politiques/effectif",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipédia — Groupe Union nationale pour les territoires",
        url: "https://fr.wikipedia.org/wiki/Groupe_Union_nationale_pour_les_territoires",
        accessedOn: '2026-12-25',
      },
      {
        name: "LCP — Marine Le Pen condamnée par la justice, mais éligible : comment la cour d'appel de Paris a motivé sa décision",
        url: "https://lcp.fr/actualites/marine-le-pen-condamnee-par-la-justice-mais-eligible-comment-la-cour-d-appel-de-paris-a",
        accessedOn: '2026-12-25',
      },
      {
        name: "Euronews — Le pourvoi en cassation de Marine Le Pen « devrait se tenir » le 4 mars",
        url: "https://fr.euronews.com/2026/12/10/le-pourvoi-en-cassation-de-marine-le-pen-devrait-se-tenir-le-4-mars-prochain",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipédia — Groupe Rassemblement national (Assemblée nationale)",
        url: "https://fr.wikipedia.org/wiki/Groupe_Rassemblement_national_(Assembl%C3%A9e_nationale)",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Assemblée nationale",
        seats: 120,
        totalSeats: 577,
        source: {
          name: "Assemblée nationale — effectif des groupes politiques",
          url: "https://www2.assemblee-nationale.fr/instances/liste/groupes_politiques/effectif",
          accessedOn: '2026-12-25',
          note: "117 membres et 3 apparentés.",
        },
      },
      {
        chamber: "Sénat",
        seats: 12,
        totalSeats: 348,
        source: {
          name: "Wikipédia — Groupe Union nationale pour les territoires",
          url: "https://fr.wikipedia.org/wiki/Groupe_Union_nationale_pour_les_territoires",
          accessedOn: '2026-12-25',
          note: "Groupe commun avec l'Union des droites pour la République, 15 membres au total selon la page du Sénat consultée le même jour.",
        },
      },
    ],
    officialWebsite: 'https://rassemblementnational.fr',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/RNational_off' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Front National / Rassemblement National » (France)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: "LCP — Législatives 2024 : le programme du Rassemblement national en matière d'immigration à l'épreuve de la Constitution",
        url: 'https://lcp.fr/actualites/legislatives-2024-le-programme-du-rassemblement-national-en-matiere-d-immigration-a-l',
        accessedOn: '2026-10-20',
        note: "Programme des législatives de 2024 présenté par Jordan Bardella (article du 28 juin 2024) : suppression du droit du sol, durcissement du regroupement familial, « priorité nationale », allocations familiales réservées aux Français, rétablissement du délit de séjour irrégulier, remplacement de l'aide médicale d'État par une aide d'urgence vitale. Le compte rendu ne fait état d'aucune mesure de remigration. En janvier 2024, Marine Le Pen s'est déclarée en total désaccord avec le projet d'expulsions massives discuté à Potsdam sous ce nom (AFP, via The Times of Israel, 30 janvier 2024 : https://www.timesofisrael.com/germanys-afd-sets-up-talks-with-frances-le-pen-to-clarify-immigrant-expulsion-spat/).",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Assemblée nationale — données ouvertes, dossiers législatifs de la XVIIe législature",
        url: 'https://data.assemblee-nationale.fr/static/openData/repository/17/loi/dossiers_legislatifs/Dossiers_Legislatifs.json.zip',
        accessedOn: '2026-10-20',
        note: "Groupe d'opposition. Aucune des propositions de loi déposées par des députés RN depuis juillet 2024 n'a été promulguée, dont deux visant à rétablir le délit de séjour irrégulier (19 décembre 2024 et 16 septembre 2025) et une visant à abroger le titre de séjour pour soins (26 mai 2026). Le 30 octobre 2025, l'Assemblée a adopté une résolution non contraignante du député RN Guillaume Bigot appelant à dénoncer les accords franco-algériens de 1968 (https://www.assemblee-nationale.fr/dyn/17/dossiers/denoncer_accords_franco_algeriens_27_decembre_1968).",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2024',
        chamber: 'Assemblée nationale',
        level: 'national',
        date: '2024-07-07',
        seats: 125,
        totalSeats: 577,
        votePercent: 32.05,
        source: {
          name: "Wikipedia — 2024 French legislative election",
          url: "https://en.wikipedia.org/wiki/2024_French_legislative_election",
          accessedOn: '2026-12-25',
          note: "Candidats classés RN par le ministère de l'Intérieur : 37 élus au premier tour et 88 au second. Part des voix au second tour (32,05 %) ; 29,26 % au premier tour, le 30 juin 2024. Avec les 17 élus de ses alliés conduits par Éric Ciotti, le total est de 142 sièges et 37,1 % des voix au second tour.",
        },
      },
      {
        label: 'Élections législatives 2022',
        chamber: 'Assemblée nationale',
        level: 'national',
        date: '2022-06-19',
        seats: 89,
        totalSeats: 577,
        votePercent: 17.3,
        source: {
          name: "Wikipedia — 2022 French legislative election",
          url: "https://en.wikipedia.org/wiki/2022_French_legislative_election",
          accessedOn: '2026-12-25',
          note: "Part des voix au second tour (17,30 %) ; 18,68 % au premier tour, le 12 juin 2022.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 30,
        totalSeats: 81,
        votePercent: 31.37,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, France",
          url: 'https://results.elections.europa.eu/en/national-results/france/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élections régionales 2021",
        chamber: "Conseils régionaux et territoriaux",
        level: 'regional',
        date: '2021-06-27',
        seats: 252,
        totalSeats: 1926,
        votePercent: 19.05,
        source: {
          name: "Wikipédia — Élections régionales françaises de 2021",
          url: 'https://fr.wikipedia.org/wiki/%C3%89lections_r%C3%A9gionales_fran%C3%A7aises_de_2021',
          accessedOn: '2026-12-23',
          note: "Ensemble des 1 926 sièges de conseillers régionaux et territoriaux. Part des voix au second tour du 27 juin 2021 (19,05 %) ; 18,68 % au premier tour du 20 juin.",
        },
      },
    ],
    europeanRepresentation: {
      meps: 29,
      totalCountryMeps: 81,
      europeanGroup: "Patriotes pour l'Europe (PfE)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Trente élus en 2024 ; Malika Sorel a quitté la délégation en avril 2025 et siège comme non-inscrite.",
      },
    },
    localImplantation: {
      summary:
        "74 mairies remportées aux municipales de mars 2026 par le RN et ses alliés de l'UDR, dont 31 dès le premier tour. Le RN en détenait 22 avant le scrutin et en a conservé 20. Louis Aliot est réélu à Perpignan, Christophe Barthès l'emporte à Carcassonne ; Nice revient à son allié Éric Ciotti (UDR). Les décomptes varient selon la façon de classer les listes sans étiquette : le RN revendique 70 communes ; d'après les chiffres du ministère de l'Intérieur, l'AFP en relève 55 de plus de 3 500 habitants, et 3 006 conseillers municipaux, pour le parti et ses alliés.",
      mayors: 74,
      mayorsOf: 34875,
      mayorsNote: "Décompte du RN et de ses alliés de l'UDR.",
      totalsSource: {
        name: 'OFGL / DGCL — Annexe 6 : le périmètre des communes et des EPCI au 1er janvier 2026',
        url: 'https://www.collectivites-locales.gouv.fr/files/files/Etudes-et-statistiques/OFGL/2026/Annexes%206%20%C3%A0%208.pdf',
        accessedOn: '2026-12-23',
        note: 'Nombre de communes en France métropolitaine et dans les DOM au 1er janvier 2026, stable avant les municipales de mars 2026 ; chaque commune a un maire.',
      },
      source: {
        name: "Wikipédia — Élections municipales françaises de 2026",
        url: "https://fr.wikipedia.org/wiki/%C3%89lections_municipales_fran%C3%A7aises_de_2026",
        accessedOn: '2026-12-25',
      },
      moreSources: [
        {
          name: "Public Sénat — Municipales 2026 : le RN a « suffisamment de forces vives pour espérer pouvoir constituer un groupe au Sénat »",
          url: "https://www.publicsenat.fr/actualites/politique/municipales-2026-le-rn-a-suffisamment-de-forces-vives-pour-esperer-pouvoir-constituer-un-groupe-au-senat",
          accessedOn: '2026-12-25',
        },
      ],
    },
    founded: 1972,
    description:
      "Fondé en 1972 sous le nom de Front National, renommé Rassemblement National en 2018. Présidé par Jordan Bardella ; Marine Le Pen est sa candidate à l'élection présidentielle de 2027.",
    descriptionSources: [
      {
        name: "Wikipédia — Rassemblement national",
        url: "https://fr.wikipedia.org/wiki/Rassemblement_national",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipédia — Élection présidentielle française de 2027",
        url: "https://fr.wikipedia.org/wiki/%C3%89lection_pr%C3%A9sidentielle_fran%C3%A7aise_de_2027",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'reconquete',
    name: 'Reconquête !',
    countryCode: 'FR',
    positioning: 'Droite radicale, national-conservateur',
    electoralStatus: 'extra-parlementaire',
    electoralStatusDetail:
      "Aucun député à l'Assemblée nationale (0,75 % des voix au 1er tour des législatives, le 30 juin 2024). Une eurodéputée, Sarah Knafo, vice-présidente du groupe Europe des nations souveraines depuis juillet 2024.",
    electoralStatusSource: {
      name: "Wikipedia — Reconquête",
      url: "https://en.wikipedia.org/wiki/Reconqu%C3%AAte",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Parlement européen, données ouvertes — Sarah Knafo",
        url: "https://data.europarl.europa.eu/api/v2/meps/256924",
        accessedOn: '2026-12-26',
      },
    ],
    officialWebsite: 'https://parti-reconquete.fr',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/Reconquete_off' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Reconquete » (France)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'remigration',
      source: {
        name: "Public Sénat — Présidentielle 2022 : Éric Zemmour détaille son programme et assume le terme « remigration »",
        url: 'https://www.publicsenat.fr/actualites/non-classe/presidentielle-2022-eric-zemmour-detaille-son-programme-et-assume-le-terme',
        accessedOn: '2026-10-05',
        note: "Le 23 mars 2022, Éric Zemmour, fondateur et président du parti, a déclaré : « Nous créerons un grand ministère de la remigration doté de tous les moyens humains et matériels pour mettre en œuvre cette nouvelle politique migratoire », en assumant explicitement le terme. Usage direct du terme par le dirigeant du parti — critère central de la méthodologie de ce site.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Wikipedia — Reconquête (political party)",
        url: "https://en.wikipedia.org/wiki/Reconqu%C3%AAte_(political_party)",
        accessedOn: '2026-10-21',
        note: "Aucun député à l'Assemblée nationale (0 siège sur 577 depuis les élections législatives de 2024) : aucun texte déposé au niveau national.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2024',
        chamber: 'Assemblée nationale',
        level: 'national',
        date: '2024-06-30',
        seats: 0,
        totalSeats: 577,
        votePercent: 0.75,
        source: {
          name: 'France info',
          url: 'https://www.franceinfo.fr/politique/parti-reconquete/',
          accessedOn: '2026-09-09',
        },
      },
      {
        label: 'Élections européennes 2024 (liste « La France fière »)',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 5,
        totalSeats: 81,
        votePercent: 5.47,
        source: {
          name: 'Touteleurope.eu',
          url: 'https://www.touteleurope.eu/vie-politique-des-etats-membres/reconquete-le-parti-d-eric-zemmour-annonce-rejoindre-le-groupe-ecr-au-parlement-europeen/',
          accessedOn: '2026-09-09',
        },
      },
    ],
    europeanRepresentation: {
      meps: 1,
      totalCountryMeps: 81,
      europeanGroup: "Europe des nations souveraines (ESN)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Cinq élus en 2024, dont quatre exclus du parti dès le 12 juin 2024 ; seule Sarah Knafo siège encore pour lui.",
      },
    },
    founded: 2021,
    description:
      "Fondé par Éric Zemmour en décembre 2021. Après les élections européennes de 2024, le bureau exécutif s'est resserré autour d'Éric Zemmour, Sarah Knafo et Stanislas Rigault.",
    descriptionSources: [
      {
        name: "Wikipédia — Reconquête (parti politique)",
        url: "https://fr.wikipedia.org/wiki/Reconqu%C3%AAte_(parti_politique)",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'udr',
    name: 'Union des droites pour la République (UDR)',
    countryCode: 'FR',
    positioning: "Droite nationale et identitaire, classée union de l'extrême droite (UXD) par le ministère de l'Intérieur",
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Dix-sept députés, de quoi former son propre groupe à l'Assemblée nationale, et deux sénateurs, inscrits avec ceux du RN dans le groupe « Union nationale pour les territoires ». Aux municipales de mars 2026, le parti a remporté Nice, cinquième ville de France, où Éric Ciotti a été élu maire, ainsi que Montauban, soit une dizaine de mairies au total. Fondé le 31 août 2024, après les législatives, il n'a pas encore disputé d'élections législatives générales sous son propre nom, mais il a gagné deux partielles : Pierre-Henri Carbonnel en Tarn-et-Garonne (12 octobre 2025) et Antoine Valentin en Haute-Savoie (1er février 2026).",
    electoralStatusSource: {
      name: "Wikipédia — Union des droites pour la République",
      url: "https://fr.wikipedia.org/wiki/Union_des_droites_pour_la_R%C3%A9publique",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipédia — Pierre-Henri Carbonnel",
        url: "https://fr.wikipedia.org/wiki/Pierre-Henri_Carbonnel",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipédia — Antoine Valentin",
        url: "https://fr.wikipedia.org/wiki/Antoine_Valentin",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Assemblée nationale",
        seats: 17,
        totalSeats: 577,
        source: {
          name: "Assemblée nationale — effectif des groupes politiques",
          url: "https://www2.assemblee-nationale.fr/instances/liste/groupes_politiques/effectif",
          accessedOn: '2026-12-25',
        },
      },
      {
        chamber: "Sénat",
        seats: 2,
        totalSeats: 348,
        source: {
          name: "Wikipédia — Union des droites pour la République",
          url: "https://fr.wikipedia.org/wiki/Union_des_droites_pour_la_R%C3%A9publique",
          accessedOn: '2026-12-25',
          note: "Laurent Castillo et Gaëlle Frontoni ; Sylvie Goy-Chavent est rattachée au parti dans le groupe commun avec le RN.",
        },
      },
    ],
    officialWebsite: 'https://www.udr.fr',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/ECiotti', leader: 'Éric Ciotti' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Union des droites pour la République » (France)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite (cas limite). Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026. Pour les municipales de 2026, la circulaire du ministère de l'Intérieur du 2 février 2026 range l'UDR dans le bloc « extrême droite » ; le Conseil d'État a rejeté le recours de l'UDR et d'Éric Ciotti contre ce classement le 27 février 2026 (n° 512694 et autres ; Le Monde du droit, 3 mars 2026 : https://www.lemondedudroit.fr/public/282-droit-public-general/103261-municipales-lfi-a-l-extreme-gauche-udr-a-l-extreme-droite.html, consulté le 2026-10-20).",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: "Assemblée nationale — données ouvertes, dossiers législatifs de la XVIIe législature",
        url: "https://data.assemblee-nationale.fr/static/openData/repository/17/loi/dossiers_legislatifs/Dossiers_Legislatifs.json.zip",
        accessedOn: '2026-10-20',
        note: "Propositions de loi déposées par ses députés : interdiction du mariage des personnes visées par une mesure d'éloignement (11 mars 2025), « priorité nationale et locale » (proposition de loi constitutionnelle, 11 décembre 2025), suspension du regroupement familial des étrangers bénéficiaires de la protection subsidiaire (12 mai 2026), exigence de résidence effective en France pour acquérir la nationalité (20 octobre 2026).",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Assemblée nationale — données ouvertes, dossiers législatifs de la XVIIe législature",
        url: 'https://data.assemblee-nationale.fr/static/openData/repository/17/loi/dossiers_legislatifs/Dossiers_Legislatifs.json.zip',
        accessedOn: '2026-10-20',
        note: "Groupe d'opposition. Aucune des propositions de loi déposées par ses députés depuis 2024 n'a été promulguée, dont une proposition de loi constitutionnelle « relative à la priorité nationale et locale » (11 décembre 2025) et une proposition visant à suspendre le regroupement familial des étrangers bénéficiaires de la protection subsidiaire (12 mai 2026). Le parti dispose en revanche, depuis mars 2026, d'un pouvoir exécutif local à Nice et Montauban.",
      },
    },
    europeanRepresentation: {
      meps: 0,
      totalCountryMeps: 81,
      source: {
        name: "Wikipédia — Laurent Castillo",
        url: "https://fr.wikipedia.org/wiki/Laurent_Castillo",
        accessedOn: '2026-12-25',
        note: "Laurent Castillo, seul eurodéputé du parti depuis janvier 2026, a quitté le Parlement européen après son élection au Sénat français, le 27 septembre 2026.",
      },
    },
    localImplantation: {
      summary:
        "Dix mairies après les municipales de mars 2026, dont Nice, cinquième commune de France (Éric Ciotti), et Montauban (Didier Lallemand). Le parti comptait plus de 13 000 adhérents en novembre 2024, selon Europe 1.",
      mayors: 10,
      mayorsOf: 34875,
      totalsSource: {
        name: 'OFGL / DGCL — Annexe 6 : le périmètre des communes et des EPCI au 1er janvier 2026',
        url: 'https://www.collectivites-locales.gouv.fr/files/files/Etudes-et-statistiques/OFGL/2026/Annexes%206%20%C3%A0%208.pdf',
        accessedOn: '2026-12-23',
        note: 'Nombre de communes en France métropolitaine et dans les DOM au 1er janvier 2026, stable avant les municipales de mars 2026 ; chaque commune a un maire.',
      },
      source: {
        name: "Wikipédia — Union des droites pour la République",
        url: "https://fr.wikipedia.org/wiki/Union_des_droites_pour_la_R%C3%A9publique",
        accessedOn: '2026-12-25',
      },
      moreSources: [
        {
          name: "Europe 1 — Deux mois et demi après sa création, le parti d'Éric Ciotti compte plus de 13.000 adhérents",
          url: "https://www.europe1.fr/politique/info-europe-1-deux-mois-et-demi-apres-sa-creation-le-parti-deric-ciotti-compte-plus-de-13000-adherents-4280228",
          accessedOn: '2026-12-25',
        },
      ],
    },
    founded: 2024,
    description:
      "Né le 31 août 2024 de la rupture d'Éric Ciotti avec Les Républicains, qu'il présidait, après son ralliement au Rassemblement national pour les législatives anticipées de juillet 2024. Cette décision avait provoqué une tentative d'exclusion, puis la scission du parti. Prolonge une structure créée en 2012 sous le nom d'Association des Amis d'Éric Ciotti.",
    descriptionSources: [
      {
        name: "Wikipédia — Union des droites pour la République",
        url: "https://fr.wikipedia.org/wiki/Union_des_droites_pour_la_R%C3%A9publique",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'afd',
    name: 'Alternative für Deutschland (AfD)',
    countryCode: 'DE',
    positioning: 'Droite radicale, national-conservateur',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Deuxième force politique du Bundestag depuis les élections fédérales du 23 février 2025 (20,8% des voix, 152 sièges). Coprésidence de groupe : Alice Weidel et Tino Chrupalla. Aucun parti n'accepte de coalition avec l'AfD au niveau fédéral (« Brandmauer »). En 2026, le parti est arrivé en tête de deux élections régionales, en Saxe-Anhalt (43,8 %) et en Mecklembourg-Poméranie-Occidentale (38,2 %) ; il gouverne la Saxe-Anhalt, son premier Land, depuis le 8 décembre 2026, sans majorité (39 sièges sur 83).",
    electoralStatusSource: {
      name: "Die Bundeswahlleiterin — résultat définitif Bundestagswahl 2025",
      url: "https://www.bundeswahlleiterin.de/info/presse/mitteilungen/bundestagswahl-2025/29_25_endgueltiges-ergebnis.html",
      accessedOn: '2026-12-23',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipédia — Kabinett Siegmund",
        url: "https://de.wikipedia.org/wiki/Kabinett_Siegmund",
        accessedOn: '2026-12-25',
      },
      {
        name: "The Guardian — Far-right politician elected as German state premier for first time since 1945",
        url: "https://www.theguardian.com/world/2026/dec/08/far-right-afd-ulrich-siegmund-elected-germany-saxony-anhalt",
        accessedOn: '2026-12-23',
      },
    ],
    currentSeats: [
      {
        chamber: "Bundestag",
        seats: 150,
        totalSeats: 630,
        source: {
          name: "Wikipédia — Liste der Mitglieder des Deutschen Bundestages (21. Wahlperiode)",
          url: "https://de.wikipedia.org/wiki/Liste_der_Mitglieder_des_Deutschen_Bundestages_(21._Wahlperiode)",
          accessedOn: '2026-12-25',
          note: "Groupe réduit de 152 à 150 membres : Sieghard Knodel a quitté le parti en mai 2025, Jan Wenzel Schmidt a été exclu du groupe en mars 2026.",
        },
      },
    ],
    officialWebsite: 'https://www.afd.de',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/AfD' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Alternative für Deutschland » (Allemagne)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite depuis 2015. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'remigration',
      source: {
        name: "nd-aktuell — Bundestagswahl : AfD verabschiedet extrem rechtes Wahlprogramm",
        url: 'https://www.nd-aktuell.de/artikel/1188160.bundestagswahl-remigration-afd-verabschiedet-extrem-rechtes-wahlprogramm.html',
        accessedOn: '2026-10-05',
        note: "Le congrès de Riesa du 12 janvier 2025 a inscrit la « Remigration » au programme pour les élections fédérales, à une large majorité, après qu'Alice Weidel a déclaré : « Wenn es dann Remigration heißen soll, dann heißt es eben Remigration » (« Si cela doit s'appeler remigration, alors cela s'appellera remigration »). Usage explicite du terme par le parti et sa dirigeante — critère central de la méthodologie de ce site. Une version antérieure de cette fiche affirmait à tort que le parti n'employait pas officiellement le terme.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: 'Deutscher Bundestag',
        url: 'https://www.bundestag.de/parlament/fraktionen/afd/afd-inhalt-527374',
        unverified: "registre DIP et page du groupe au Bundestag inaccessibles le 2026-10-20",
        note: "Groupe d'opposition au Bundestag, tenu à l'écart de toute coalition. Statut à vérifier : le registre DIP du Bundestag n'a pas pu être consulté le 20 octobre 2026 (accès automatisé refusé).",
      },
    },
    electoralHistory: [
      {
        label: "Élection régionale de Mecklembourg-Poméranie-Occidentale 2026",
        chamber: "Landtag de Mecklembourg-Poméranie-Occidentale",
        level: 'regional',
        date: '2026-09-20',
        seats: 32,
        totalSeats: 71,
        votePercent: 38.2,
        source: {
          name: "Wikipedia — Landtagswahl in Mecklenburg-Vorpommern 2026",
          url: 'https://de.wikipedia.org/wiki/Landtagswahl_in_Mecklenburg-Vorpommern_2026',
          accessedOn: '2026-12-25',
          note: "Le parti arrive en tête devant le SPD (35,5 %) ; la CDU échoue sous le seuil de 5 %. Tenu à l'écart de toute coalition par les autres partis.",
        },
      },
      {
        label: "Élection au Parlement de Berlin 2026",
        chamber: "Abgeordnetenhaus de Berlin",
        level: 'regional',
        date: '2026-09-20',
        seats: 29,
        totalSeats: 153,
        votePercent: 16.3,
        source: {
          name: "Wikipedia — Wahl zum Abgeordnetenhaus von Berlin 2026",
          url: 'https://de.wikipedia.org/wiki/Wahl_zum_Abgeordnetenhaus_von_Berlin_2026',
          accessedOn: '2026-12-25',
          note: "Troisième force, derrière Die Linke et la CDU.",
        },
      },
      {
        label: 'Élection régionale de Saxe-Anhalt 2026',
        chamber: 'Landtag de Saxe-Anhalt',
        level: 'regional',
        date: '2026-09-06',
        seats: 39,
        totalSeats: 83,
        votePercent: 43.8,
        source: {
          name: 'Wikipedia — Landtagswahl in Sachsen-Anhalt 2026',
          url: 'https://de.wikipedia.org/wiki/Landtagswahl_in_Sachsen-Anhalt_2026',
          accessedOn: '2026-12-25',
          note: "Meilleur score régional de l'histoire du parti ; à 3 sièges seulement de la majorité absolue (42).",
        },
        government: {
          summary: "Au pouvoir dans le Land depuis le 8 décembre 2026 : Ulrich Siegmund est le premier ministre-président issu de l'AfD. Il a été élu par le Landtag au second tour, à bulletin secret, avec la majorité absolue des voix, ce qui supposait au moins trois voix venues d'autres groupes que le sien.",
          source: {
            name: 'The Guardian — Far-right politician elected as German state premier for first time since 1945',
            url: 'https://www.theguardian.com/world/2026/dec/08/far-right-afd-ulrich-siegmund-elected-germany-saxony-anhalt',
            accessedOn: '2026-12-23',
          },
        },
      },
      {
        label: 'Élection régionale de Rhénanie-Palatinat 2026',
        chamber: 'Landtag de Rhénanie-Palatinat',
        level: 'regional',
        date: '2026-03-22',
        seats: 24,
        totalSeats: 105,
        votePercent: 19.5,
        source: {
          name: 'Landeswahlleiter Rheinland-Pfalz',
          url: 'https://www.wahlen.rlp.de/nachrichten/nachichtendetailseite/endgueltiges-ergebnis-der-landtagswahl-2026-steht-fest',
          accessedOn: '2026-09-10',
          note: "Meilleur résultat du parti dans un Land d'Allemagne de l'Ouest à ce jour.",
        },
      },
      {
        label: 'Élection régionale du Bade-Wurtemberg 2026',
        chamber: 'Landtag du Bade-Wurtemberg',
        level: 'regional',
        date: '2026-03-08',
        seats: 35,
        totalSeats: 157,
        votePercent: 18.8,
        source: {
          name: "Ministerium des Inneren Baden-Württemberg — Endgültiges Landesergebnis der Landtagswahl 2026 festgestellt",
          url: 'https://im.baden-wuerttemberg.de/de/service/presse-und-oeffentlichkeitsarbeit/pressemitteilung/pid/endgueltiges-landesergebnis-der-landtagswahl-2026-festgestellt',
          accessedOn: '2026-09-10',
          note: "Quasi-doublement du score de 2021 (+9,1 points), troisième place derrière les Verts et la CDU.",
        },
      },
      {
        label: 'Élections fédérales 2025',
        chamber: 'Bundestag',
        level: 'national',
        date: '2025-02-23',
        seats: 152,
        totalSeats: 630,
        votePercent: 20.8,
        source: {
          name: 'Deutscher Bundestag',
          url: 'https://www.bundestag.de/dokumente/textarchiv/2025/kw09-wahlergebnis-1049580',
          accessedOn: '2026-09-09',
        },
      },
      {
        label: 'Élections fédérales 2021',
        chamber: 'Bundestag',
        level: 'national',
        date: '2021-09-26',
        seats: 83,
        totalSeats: 736,
        votePercent: 10.3,
        source: {
          name: 'Universität Tübingen',
          url: 'https://uni-tuebingen.de/fakultaeten/wirtschafts-und-sozialwissenschaftliche-fakultaet/faecher/fachbereich-sozialwissenschaften/rechtsextremismusforschung/newsfullview/article/ein-blick-zurueck-die-afd-bei-den-bundestagswahlen-2021/',
          accessedOn: '2026-09-09',
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 15,
        totalSeats: 96,
        votePercent: 15.9,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Allemagne",
          url: 'https://results.elections.europa.eu/en/national-results/germany/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 15,
      totalCountryMeps: 96,
      europeanGroup: "Europe des nations souveraines (ESN)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Tous ses élus siègent dans ce groupe, que le parti a fondé en juillet 2024.",
      },
    },
    localImplantation: {
      summary:
        "Robert Sesselmann, premier Landrat (administrateur de district) issu du parti, est en fonction à Sonneberg (Thuringe) depuis le 3 juillet 2023 ; Hannes Loth, élu en juillet 2023 à Raguhn-Jeßnitz (Saxe-Anhalt), est le premier maire AfD élu à plein temps. Aux élections municipales de Hesse de mars 2026, le parti obtient 14,8 % des voix selon le résultat provisoire, contre 6,8 % en 2021.",
      source: {
        name: 'hessenschau — Vorläufiges Landesergebnis der Kommunalwahl sieht CDU vor SPD und AfD',
        url: 'https://www.hessenschau.de/politik/kommunalwahlen/vorlaeufiges-landesergebnis-der-kommunalwahl-sieht-cdu-vor-spd-und-afd-v6,vorlaeufiges-ergebnis-kom-hessen-100.html',
        accessedOn: '2026-10-21',
        note: "Article du 20 mars 2026. Robert Sesselmann : https://en.wikipedia.org/wiki/Robert_Sesselmann ; Hannes Loth : https://de.wikipedia.org/wiki/Hannes_Loth (consultés le 2026-10-21).",
      },
    },
    founded: 2013,
    description:
      "Fondé en 2013, d'abord sur une ligne anti-euro avant de se recentrer sur l'immigration et l'identité nationale à partir de 2015. Depuis les élections fédérales de 2025, deuxième force politique du Bundestag.",
    descriptionSources: [
      {
        name: "Wikipedia — Alternative for Germany",
        url: "https://en.wikipedia.org/wiki/Alternative_for_Germany",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'bsw',
    name: 'Bündnis Soziale Gerechtigkeit und Wirtschaftliche Vernunft (BSW)',
    countryCode: 'DE',
    positioning: 'Populiste de gauche, national-conservateur sur l\'immigration',
    electoralStatus: 'extra-parlementaire',
    electoralStatusDetail:
      "Aucun élu au Bundestag : aux élections fédérales de février 2025, le parti a manqué de 0,02 point le seuil de 5 % (4,981 %). Au niveau régional, il a cogouverné le Brandebourg avec le SPD jusqu'en janvier 2026 et la Thuringe avec la CDU et le SPD jusqu'en septembre 2026. En 2026, il est entré au Landtag de Saxe-Anhalt (5 sièges), où il accepte de voter avec l'AfD au cas par cas, sans coalition ; il est resté sous le seuil de 5 % au Bade-Wurtemberg, en Mecklembourg-Poméranie-Occidentale et à Berlin.",
    electoralStatusSource: {
      name: "Wikipedia — BSW (political party)",
      url: "https://en.wikipedia.org/wiki/BSW_(political_party)",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Springer Nature — The Sahra Wagenknecht Alliance (BSW) and the 2025 Federal Election: So Near, Yet So Far",
        url: "https://link.springer.com/chapter/10.1007/978-3-032-20555-1_20",
        accessedOn: '2026-09-10',
      },
      {
        name: "Stuttgarter Zeitung — Warum hat das BSW jetzt einen neuen Namen?",
        url: "https://www.stuttgarter-zeitung.de/politik/buendnis-sahra-wagenknecht-warum-hat-das-bsw-einen-neuen-namen-79520728.html",
        accessedOn: '2026-12-25',
      },
    ],
    officialWebsite: 'https://bsw-vg.de',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/BSWbund' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Bündnis Sahra Wagenknecht » (Allemagne)",
      url: "https://popu-list.github.io/Data/The%20PopuList%204.0.csv",
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême gauche ; non codé d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026. Inclusion au titre du critère (a) de la méthodologie : son programme de 2025 demande de mettre fin à l'immigration irrégulière (voir « Intention »).",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'InfoMigrants — German elections: What does the BSW say about migration in its manifesto?',
        url: 'https://www.infomigrants.net/en/post/62871/german-elections-what-does-the-bsw-say-about-migration-in-its-manifesto',
        accessedOn: '2026-10-20',
        note: "Programme des élections fédérales de 2025 : mettre fin à l'immigration irrégulière, expulser les personnes sans droit au séjour, refuser le séjour à celles déjà passées par un pays tiers sûr. L'argument principal est la préservation de l'État social (« un État social fort ne peut fonctionner que si tout le monde n'est pas autorisé à entrer »), à côté d'arguments de sécurité. InfoMigrants relève « certaines similarités » avec le programme de l'AfD.",
      },
    },
    actionStatus: {
      tag: 'mesures_concretes',
      source: {
        name: "Ministère de la Justice, des Migrations et de la Protection des consommateurs de Thuringe — Abschiebungshaft hat Priorität",
        url: 'https://justiz.thueringen.de/aktuelles/veranstaltungen/detailseite/abschiebungshaft-hat-prioritaet',
        accessedOn: '2026-12-23',
        note: "Mesure adoptée en Thuringe par le gouvernement CDU–BSW–SPD de Mario Voigt, où le BSW détenait trois ministères de décembre 2024 à septembre 2026 : premier centre de rétention administrative du Land, à Arnstadt, présenté le 10 avril 2025 par la ministre des Migrations Beate Meißner (CDU) comme la mise en œuvre d'un « projet central » du contrat de gouvernement. Ouvert en août 2025 avec 10 places, porté à 15 en octobre 2026 ; plus de 150 personnes y ont été placées, dont plus de 100 expulsées (dpa, 31 octobre 2026 : https://www.volksstimme.de/panorama/bilanz-mehr-als-150-menschen-in-thuringer-abschiebehaft-4348116). Les trois ministres du BSW (Katja Wolf, Steffen Schütz, Tilo Kummer) ont quitté le parti le 4 septembre 2026 en restant au gouvernement (Tagesspiegel : https://www.tagesspiegel.de/krise-in-thuringen-zehn-weitere-abgeordnete-treten-aus-bsw-aus--regierung-unter-voigt-soll-bestehen-bleiben-16017008.html) : le BSW n'a plus de ministre depuis, mais la mesure reste en vigueur. La coalition SPD–BSW du Brandebourg (décembre 2024 – 6 janvier 2026) n'a pas été examinée. Absent du Bundestag depuis les élections de 2025.",
      },
    },
    electoralHistory: [
      {
        label: "Élection régionale de Mecklembourg-Poméranie-Occidentale 2026",
        chamber: "Landtag de Mecklembourg-Poméranie-Occidentale",
        level: 'regional',
        date: '2026-09-20',
        seats: 0,
        totalSeats: 71,
        votePercent: 4.8,
        source: {
          name: "Wikipedia — Landtagswahl in Mecklenburg-Vorpommern 2026",
          url: 'https://de.wikipedia.org/wiki/Landtagswahl_in_Mecklenburg-Vorpommern_2026',
          accessedOn: '2026-12-25',
          note: "Sous le seuil de 5 %.",
        },
      },
      {
        label: "Élection au Parlement de Berlin 2026",
        chamber: "Abgeordnetenhaus de Berlin",
        level: 'regional',
        date: '2026-09-20',
        seats: 0,
        totalSeats: 153,
        votePercent: 4.7,
        source: {
          name: "Wikipedia — Wahl zum Abgeordnetenhaus von Berlin 2026",
          url: 'https://de.wikipedia.org/wiki/Wahl_zum_Abgeordnetenhaus_von_Berlin_2026',
          accessedOn: '2026-12-25',
          note: "Sous le seuil de 5 %.",
        },
      },
      {
        label: 'Élection régionale de Saxe-Anhalt 2026',
        chamber: 'Landtag de Saxe-Anhalt',
        level: 'regional',
        date: '2026-09-06',
        seats: 5,
        totalSeats: 83,
        votePercent: 5.3,
        source: {
          name: 'Wikipedia — Landtagswahl in Sachsen-Anhalt 2026',
          url: 'https://de.wikipedia.org/wiki/Landtagswahl_in_Sachsen-Anhalt_2026',
          accessedOn: '2026-12-25',
        },
      },
      {
        label: 'Élections fédérales 2025',
        chamber: 'Bundestag',
        level: 'national',
        date: '2025-02-23',
        seats: 0,
        totalSeats: 630,
        votePercent: 4.981,
        source: {
          name: 'Springer Nature',
          url: 'https://link.springer.com/chapter/10.1007/978-3-032-20555-1_20',
          accessedOn: '2026-09-10',
          note: "À 0,02 point du seuil de 5 % nécessaire pour entrer au Bundestag.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 6,
        totalSeats: 96,
        votePercent: 6.2,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Allemagne",
          url: 'https://results.elections.europa.eu/en/national-results/germany/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élection régionale de Brandebourg 2024",
        chamber: "Landtag de Brandebourg",
        level: 'regional',
        date: '2024-09-22',
        seats: 14,
        totalSeats: 88,
        votePercent: 13.5,
        source: {
          name: "Wikipedia — 2024 Brandenburg state election",
          url: 'https://en.wikipedia.org/wiki/2024_Brandenburg_state_election',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élection régionale de Thuringe 2024",
        chamber: "Landtag de Thuringe",
        level: 'regional',
        date: '2024-09-01',
        seats: 15,
        totalSeats: 88,
        votePercent: 15.8,
        source: {
          name: "Wikipedia — 2024 Thuringian state election",
          url: 'https://en.wikipedia.org/wiki/2024_Thuringian_state_election',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élection régionale de Saxe 2024",
        chamber: "Landtag de Saxe",
        level: 'regional',
        date: '2024-09-01',
        seats: 15,
        totalSeats: 120,
        votePercent: 11.8,
        source: {
          name: "Wikipedia — 2024 Saxony state election",
          url: 'https://en.wikipedia.org/wiki/2024_Saxony_state_election',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 4,
      totalCountryMeps: 96,
      europeanGroup: "Non-inscrits",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Six élus en 2024 ; Friedrich Pürner et Thomas Geisel ont quitté le parti, en février 2025 et en juillet 2026.",
      },
    },
    founded: 2024,
    description:
      "Fondé en janvier 2024 par Sahra Wagenknecht, ancienne figure de proue de Die Linke, après sa rupture avec ce parti. Appelé Bündnis Sahra Wagenknecht jusqu'au 30 septembre 2026, il a changé de nom en gardant son sigle. Combine positions économiques de gauche (hausse du salaire minimum, des retraites, plafonnement des loyers) et ligne restrictive sur l'immigration et l'octroi de l'asile.",
    descriptionSources: [
      {
        name: "Wikipedia — BSW (political party)",
        url: "https://en.wikipedia.org/wiki/BSW_(political_party)",
        accessedOn: '2026-12-25',
      },
      {
        name: "Stuttgarter Zeitung — Warum hat das BSW jetzt einen neuen Namen?",
        url: "https://www.stuttgarter-zeitung.de/politik/buendnis-sahra-wagenknecht-warum-hat-das-bsw-einen-neuen-namen-79520728.html",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'reform-uk',
    name: 'Reform UK',
    countryCode: 'GB',
    positioning: 'National-populiste, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Huit députés à la Chambre des communes : Nigel Farage (Clacton), Lee Anderson (Ashfield), Suella Braverman (Fareham and Waterlooville), Robert Jenrick (Newark), Danny Kruger (East Wiltshire), Sarah Pochin (Runcorn and Helsby), Andrew Rosindell (Romford) et Richard Tice (Boston and Skegness), dont plusieurs venus du Parti conservateur. Visé par une enquête du commissaire aux normes du Parlement sur des dons non déclarés, Nigel Farage a démissionné de son siège en juillet 2026, puis l'a retrouvé à l'élection partielle du 13 août 2026 (63,3 % des voix). Le 7 mai 2026, le parti a gagné 34 sièges au Senedd gallois (deuxième force) et 17 au Parlement écossais (deuxième force à égalité avec le Labour) ; il contrôle de nombreux conseils locaux anglais.",
    electoralStatusSource: {
      name: "UK Parliament, données ouvertes — députés Reform UK en exercice",
      url: "https://members-api.parliament.uk/api/Members/Search?PartyId=1036&House=1&IsCurrentMember=true",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — 2026 Clacton by-election",
        url: "https://en.wikipedia.org/wiki/2026_Clacton_by-election",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Nigel Farage",
        url: "https://en.wikipedia.org/wiki/Nigel_Farage",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Chambre des communes",
        seats: 8,
        totalSeats: 650,
        source: {
          name: "UK Parliament — composition actuelle de la Chambre des communes",
          url: "https://members-api.parliament.uk/api/Parties/StateOfTheParties/1/2026-12-25",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://www.reformparty.uk',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/reformparty_uk' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Brexit Party / Reform » (Royaume-Uni)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: "Reform UK — Our Contract with You (programme des élections générales de 2024)",
        url: 'https://assets.nationbuilder.com/reformuk/pages/253/attachments/original/1718625371/Reform_UK_Our_Contract_with_You.pdf',
        accessedOn: '2026-10-20',
        note: "Premier des cinq engagements : gel de toute immigration « non essentielle », les compétences essentielles, surtout dans la santé, faisant exception. Détention et expulsion des migrants arrivés illégalement, renvoi des embarcations vers la France si nécessaire, sortie de la Convention européenne des droits de l'homme. Le document n'emploie pas le terme « remigration ».",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "UK Parliament — Bills : Universal Credit (British Citizens) Bill",
        url: 'https://bills.parliament.uk/bills/4056',
        accessedOn: '2026-10-20',
        note: "Huit députés sur 650. Aucun projet de loi déposé par ses députés n'est devenu loi depuis les élections de 2024, dont le Universal Credit (British Citizens) Bill de Richard Tice (première lecture le 6 janvier 2026) et le Deprivation of Citizenship (Promotion of Terrorism or Violence) Bill de Sarah Pochin (7 janvier 2026). Parmi ses députés actuels, Suella Braverman avait porté l'Illegal Migration Act 2023 comme ministre de l'Intérieur d'un gouvernement conservateur.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections du Senedd gallois 2026',
        chamber: 'Senedd (Parlement gallois)',
        level: 'regional',
        date: '2026-05-07',
        seats: 34,
        totalSeats: 96,
        votePercent: 29.3,
        source: {
          name: "Wikipedia — 2026 Senedd election",
          url: "https://en.wikipedia.org/wiki/2026_Senedd_election",
          accessedOn: '2026-12-25',
          note: "Premiers sièges gagnés par le parti à une élection du Senedd, élargi à 96 sièges pour ce scrutin. Il devient la deuxième force politique du pays, derrière Plaid Cymru et devant le Labour gallois (9 sièges), qui dirigeait le pays depuis la dévolution.",
        },
      },
      {
        label: 'Élections du Parlement écossais (Holyrood) 2026',
        chamber: 'Scottish Parliament',
        level: 'regional',
        date: '2026-05-07',
        seats: 17,
        totalSeats: 129,
        votePercent: 16.6,
        source: {
          name: "Wikipedia — 2026 Scottish Parliament election",
          url: "https://en.wikipedia.org/wiki/2026_Scottish_Parliament_election",
          accessedOn: '2026-12-25',
          note: "Part des voix de liste régionale (16,6 %) ; 15,8 % dans les circonscriptions. Premiers sièges gagnés par le parti à une élection du Parlement écossais, à égalité avec le Labour (17 chacun), derrière le SNP, qui reste premier sans majorité absolue.",
        },
      },
      {
        label: 'Élections générales 2024',
        chamber: 'Chambre des communes',
        level: 'national',
        date: '2024-07-04',
        seats: 5,
        totalSeats: 650,
        votePercent: 14.3,
        source: {
          name: 'BBC News — 2024 UK general election results',
          url: 'https://www.bbc.com/news/election/2024/uk/results',
          accessedOn: '2026-09-09',
          note: "5 sièges obtenus le soir de l'élection ; le groupe parlementaire est passé à 8 depuis, par ralliement de députés élus sous étiquette conservatrice.",
        },
      },
    ],
    localImplantation: {
      summary:
        "Aux élections locales du 1er mai 2025, le parti gagne 677 sièges de conseillers, prend le contrôle de dix conseils (dont le Kent, le Lincolnshire et le comté de Durham) et remporte les deux mairies élues au suffrage direct de Greater Lincolnshire et de Hull and East Yorkshire. Aux élections locales de mai 2026, il gagne 1 451 sièges ; il entre la même année au Senedd et au Parlement écossais (voir le calendrier électoral).",
      source: {
        name: 'Wikipedia — 2025 United Kingdom local elections',
        url: 'https://en.wikipedia.org/wiki/2025_United_Kingdom_local_elections',
        accessedOn: '2026-10-21',
      },
    },
    founded: 2018,
    description:
      "Fondé en 2018 sous le nom Brexit Party, renommé Reform UK en 2021. Dirigé par Nigel Farage depuis le 3 juin 2024.",
    descriptionSources: [
      {
        name: "Wikipedia — Reform UK",
        url: "https://en.wikipedia.org/wiki/Reform_UK",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'restore-britain',
    name: 'Restore Britain',
    countryCode: 'GB',
    positioning: 'Ethno-nationaliste, extrême droite',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Un député sur 650 à la Chambre des communes : son fondateur Rupert Lowe, élu de Great Yarmouth en 2024 sous l'étiquette Reform UK avant d'en être suspendu en mars 2025. Le parti revendique 130 000 adhérents cotisants (juin 2026) et compte 39 conseillers locaux (20 novembre 2026) ; sept élus du comté de Kent l'avaient rejoint en bloc en février. Les intentions de vote nationales oscillaient entre 7 et 9 % au printemps 2026. Advance UK, parti rival fondé le même jour par un autre ancien de Reform UK, Ben Habib, a été dissous le 10 juillet 2026 pour ne pas diviser cet espace politique.",
    electoralStatusSource: {
      name: "Wikipedia — Restore Britain",
      url: "https://en.wikipedia.org/wiki/Restore_Britain",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Left Foot Forward — Ben Habib winds up Advance UK to clear the way for Restore Britain",
        url: "https://leftfootforward.org/2026/06/ben-habib-winds-up-advance-uk-to-clear-the-way-for-restore-britain/",
        accessedOn: '2026-09-13',
      },
    ],
    currentSeats: [
      {
        chamber: "Chambre des communes",
        seats: 1,
        totalSeats: 650,
        source: {
          name: "UK Parliament — composition actuelle de la Chambre des communes",
          url: "https://members-api.parliament.uk/api/Parties/StateOfTheParties/1/2026-12-25",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://www.restorebritain.org.uk',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/RestoreBritain' },
      { platform: 'X', url: 'https://x.com/RupertLowe10', leader: 'Rupert Lowe' },
    ],
    classificationSource: {
      name: 'Wikipedia — Restore Britain',
      url: 'https://en.wikipedia.org/wiki/Restore_Britain',
      accessedOn: '2026-10-20',
      note: "Décrit par l'article comme « ouvertement ethno-nationaliste » et classé à l'extrême droite. L'article rapporte que le Financial Times y voit une forme de nativisme dur rarement observée depuis la disparition de fait du BNP, que HOPE not hate le range dans une « re-racialisation plus large de l'extrême droite britannique », et que The Critic le situe plus à droite que Reform. Absent de The PopuList 4.0.",
    },
    intention: {
      tag: 'remigration',
      source: {
        name: 'Wikipedia — Restore Britain',
        url: 'https://en.wikipedia.org/wiki/Restore_Britain',
        accessedOn: '2026-10-20',
        note: "Critère (b) de la méthodologie : départs massifs visant aussi des personnes en séjour régulier. Le parti vise une immigration nette négative et Rupert Lowe a publié un document de 133 pages consacré aux « expulsions de masse » (Wikipédia). Rupert Lowe veut non seulement arrêter l'immigration mais l'« inverser », sous le mot d'ordre « millions must go » (Sunder Katwala, The New World, 18 mars 2026 : https://www.thenewworld.co.uk/sunder-katwala-rupert-lowe-the-most-right-wing-mp-since-1945/), et Harrison Pitt a promis de faire de 2026 « l'année des déchéances de nationalité de masse » (UnHerd, février 2026 : https://unherd.com/2026/02/rupert-lowes-powellite-revolution/). L'emploi du mot « remigration » par les dirigeants du parti n'a pas été retrouvé dans ces sources.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "UK Parliament — Rupert Lowe, fiche de député",
        url: 'https://members.parliament.uk/member/5158/career',
        accessedOn: '2026-10-20',
        note: "Un seul député, Rupert Lowe. Son seul projet de loi depuis 2024, le Quantitative Easing (Prohibition) Bill, ne porte pas sur l'immigration ; aucun texte du parti n'a été adopté (registre des projets de loi du Parlement britannique).",
      },
    },
    electoralHistory: [
      {
        label: 'Élection partielle à la mairie du Grand Manchester 2026',
        chamber: 'Maire de la Greater Manchester Combined Authority',
        level: 'regional',
        date: '2026-07-30',
        seats: 0,
        totalSeats: 1,
        votePercent: 8.7,
        source: {
          name: 'Wikipedia — 2026 Greater Manchester mayoral by-election',
          url: 'https://en.wikipedia.org/wiki/2026_Greater_Manchester_mayoral_by-election',
          accessedOn: '2026-09-13',
          note: "Meilleur total de voix du parti à ce jour : 46 289 bulletins pour Marlon West, quatrième sur sept candidats. Scrutin uninominal remporté par la travailliste Bev Craig. La partielle découle du départ d'Andy Burnham, qui avait quitté la mairie pour se faire élire député à Makerfield six semaines plus tôt.",
        },
      },
      {
        label: 'Élection législative partielle de Makerfield 2026',
        chamber: 'Chambre des communes',
        level: 'national',
        date: '2026-06-18',
        seats: 0,
        totalSeats: 650,
        seatsContested: 1,
        votePercent: 6.84,
        source: {
          name: 'Wikipedia — 2026 Makerfield by-election',
          url: 'https://en.wikipedia.org/wiki/2026_Makerfield_by-election',
          accessedOn: '2026-09-13',
          note: "Première candidature du parti à une législative partielle : Rebecca Shepherd obtient 3 111 voix (6,84%), troisième sur quatorze candidats, derrière le Labour (Andy Burnham, 54,8%) et Reform UK (34,5%).",
        },
      },
    ],
    localImplantation: {
      summary:
        "39 conseillers locaux au 20 novembre 2026, venus pour l'essentiel d'autres partis en cours de mandat. Aux élections locales anglaises du 7 mai 2026, sa structure affiliée Great Yarmouth First a remporté les dix sièges qu'elle briguait (neuf au conseil du comté de Norfolk, un au conseil d'arrondissement de Great Yarmouth), dans la circonscription de Rupert Lowe.",
      localCouncillors: 39,
      source: {
        name: "Wikipedia — Restore Britain",
        url: "https://en.wikipedia.org/wiki/Restore_Britain",
        accessedOn: '2026-12-25',
      },
    },
    founded: 2026,
    description:
      "Lancé le 30 juin 2025 comme simple groupe de pression par Rupert Lowe, député de Great Yarmouth suspendu de Reform UK en mars 2025, puis converti en parti politique le 13 février 2026 et enregistré auprès de l'Electoral Commission le 20 mars. Le parti le plus jeune de ce répertoire. Il a disputé trois scrutins durant son premier semestre d'existence.",
    descriptionSources: [
      {
        name: "Wikipedia — Restore Britain",
        url: "https://en.wikipedia.org/wiki/Restore_Britain",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'fratelli-italia',
    name: "Fratelli d'Italia (FdI)",
    countryCode: 'IT',
    positioning: 'National-conservateur, post-néofasciste, droite radicale',
    electoralStatus: 'pouvoir',
    electoralStatusDetail:
      "Au pouvoir depuis octobre 2022 : Giorgia Meloni est présidente du Conseil, à la tête d'une coalition avec la Lega, Forza Italia et Noi Moderati.",
    electoralStatusSource: {
      name: "Wikipedia — Meloni government",
      url: "https://en.wikipedia.org/wiki/Meloni_government",
      accessedOn: '2026-12-25',
    },
    currentSeats: [
      {
        chamber: "Camera dei Deputati",
        seats: 117,
        totalSeats: 400,
        source: {
          name: "Camera dei deputati — composition actuelle des groupes",
          url: "https://www.camera.it/leg19/46",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://www.fratelli-italia.it',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/FratellidItalia' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Fratelli d'Italia » (Italie)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'Secolo d\'Italia — bilan gouvernemental',
        url: 'https://www.secoloditalia.it/2026/06/stop-allimmigrazione-irregolare-fdi-presenta-i-numeri-del-governo-meloni-su-rimpatri-e-sbarchi/',
        accessedOn: '2026-10-20',
        note: "Le parti met en avant « moins de débarquements, plus de rapatriements » : selon ses propres chiffres présentés le 3 juin 2026, 57 % d'arrivées en moins en 2024-2025 par rapport à 2023, et 43 % de moins sur les cinq premiers mois de 2026 par rapport à la même période quatre ans plus tôt.",
      },
    },
    actionStatus: {
      tag: 'mesures_concretes',
      source: {
        name: "Normattiva — legge 21 febbraio 2024, n. 14 (protocole Italie-Albanie)",
        url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2024-02-21;14",
        accessedOn: '2026-10-21',
        note: "Textes adoptés par le gouvernement Meloni, que le parti dirige, et en vigueur : loi du 21 février 2024 n° 14 ratifiant le protocole Italie-Albanie sur la coopération migratoire (en vigueur depuis le 23 février 2024) ; décret-loi du 10 mars 2023 n° 20 sur les flux d'entrée et la lutte contre l'immigration irrégulière, converti par la loi du 5 mai 2023 n° 50 (Normattiva : https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2023-03-10;20).",
      },
    },
    electoralHistory: [
      {
        label: 'Élections générales 2022',
        chamber: 'Camera dei Deputati',
        level: 'national',
        date: '2022-09-25',
        seats: 119,
        totalSeats: 400,
        votePercent: 25.99,
        source: {
          name: "Wikipedia — 2022 Italian general election",
          url: 'https://en.wikipedia.org/wiki/2022_Italian_general_election',
          accessedOn: '2026-09-15',
          note: "Attention à la lecture de cette source : les 237 sièges affichés en tête d'article sont ceux de la coalition de centre-droit menée par Giorgia Meloni, pas de Fratelli d'Italia seul, qui en obtient 119 avec 25,99% des voix.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 24,
        totalSeats: 76,
        votePercent: 28.75,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Italie",
          url: 'https://results.elections.europa.eu/en/national-results/italy/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élection régionale de Lombardie 2023",
        chamber: "Conseil régional de Lombardie",
        level: 'regional',
        date: '2023-02-13',
        seats: 22,
        totalSeats: 80,
        votePercent: 25.18,
        source: {
          name: "Wikipedia — 2023 Lombard regional election",
          url: 'https://en.wikipedia.org/wiki/2023_Lombard_regional_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : membre de la coalition de centre droit du président Attilio Fontana (Lega).",
          source: {
            name: "Wikipedia — 2023 Lombard regional election",
            url: 'https://en.wikipedia.org/wiki/2023_Lombard_regional_election',
            accessedOn: '2026-12-23',
            note: "Président et composition actuelle de la région vérifiés le 2026-12-23 sur Wikipedia, Regions of Italy (https://en.wikipedia.org/wiki/Regions_of_Italy).",
          },
        },
      },
      {
        label: "Élection régionale de Vénétie 2025",
        chamber: "Conseil régional de Vénétie",
        level: 'regional',
        date: '2025-11-24',
        seats: 9,
        totalSeats: 51,
        votePercent: 18.69,
        source: {
          name: "Wikipedia — 2025 Venetian regional election",
          url: 'https://en.wikipedia.org/wiki/2025_Venetian_regional_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : membre de la coalition de centre droit du président Alberto Stefani (Lega).",
          source: {
            name: "Wikipedia — 2025 Venetian regional election",
            url: 'https://en.wikipedia.org/wiki/2025_Venetian_regional_election',
            accessedOn: '2026-12-23',
            note: "Président et composition actuelle de la région vérifiés le 2026-12-23 sur Wikipedia, Regions of Italy (https://en.wikipedia.org/wiki/Regions_of_Italy).",
          },
        },
      },
      {
        label: "Élection régionale du Frioul-Vénétie Julienne 2023",
        chamber: "Conseil régional du Frioul-Vénétie Julienne",
        level: 'regional',
        date: '2023-04-03',
        seats: 8,
        totalSeats: 48,
        votePercent: 18.1,
        source: {
          name: "Wikipedia — 2023 Friuli-Venezia Giulia regional election",
          url: 'https://en.wikipedia.org/wiki/2023_Friuli-Venezia_Giulia_regional_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : membre de la coalition de centre droit du président Massimiliano Fedriga (Lega).",
          source: {
            name: "Wikipedia — 2023 Friuli-Venezia Giulia regional election",
            url: 'https://en.wikipedia.org/wiki/2023_Friuli-Venezia_Giulia_regional_election',
            accessedOn: '2026-12-23',
            note: "Président et composition actuelle de la région vérifiés le 2026-12-23 sur Wikipedia, Regions of Italy (https://en.wikipedia.org/wiki/Regions_of_Italy).",
          },
        },
      },
      {
        label: "Élection régionale du Latium 2023",
        chamber: "Conseil régional du Latium",
        level: 'regional',
        date: '2023-02-13',
        seats: 22,
        totalSeats: 51,
        votePercent: 33.62,
        source: {
          name: "Wikipedia — 2023 Lazio regional election",
          url: 'https://en.wikipedia.org/wiki/2023_Lazio_regional_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : premier parti de la coalition de centre droit qui a porté Francesco Rocca (indépendant) à la présidence en février 2023.",
          source: {
            name: "Wikipedia — 2023 Lazio regional election",
            url: 'https://en.wikipedia.org/wiki/2023_Lazio_regional_election',
            accessedOn: '2026-12-23',
            note: "Président et composition actuelle de la région vérifiés le 2026-12-23 sur Wikipedia, Regions of Italy (https://en.wikipedia.org/wiki/Regions_of_Italy).",
          },
        },
      },
      {
        label: "Élection régionale des Abruzzes 2024",
        chamber: "Conseil régional des Abruzzes",
        level: 'regional',
        date: '2024-03-10',
        seats: 8,
        totalSeats: 31,
        votePercent: 24.1,
        source: {
          name: "Wikipedia — 2024 Abruzzo regional election",
          url: 'https://en.wikipedia.org/wiki/2024_Abruzzo_regional_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : Marco Marsilio (FdI) préside la région, réélu en mars 2024 à la tête de la coalition de centre droit.",
          source: {
            name: "Wikipedia — 2024 Abruzzo regional election",
            url: 'https://en.wikipedia.org/wiki/2024_Abruzzo_regional_election',
            accessedOn: '2026-12-23',
            note: "Président et composition actuelle de la région vérifiés le 2026-12-23 sur Wikipedia, Regions of Italy (https://en.wikipedia.org/wiki/Regions_of_Italy).",
          },
        },
      },
      {
        label: "Élection régionale des Marches 2025",
        chamber: "Assemblée législative des Marches",
        level: 'regional',
        date: '2025-09-29',
        seats: 10,
        totalSeats: 31,
        votePercent: 27.41,
        source: {
          name: "Wikipedia — 2025 Marche regional election",
          url: 'https://en.wikipedia.org/wiki/2025_Marche_regional_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : Francesco Acquaroli (FdI) préside la région, réélu en septembre 2025 à la tête de la coalition de centre droit.",
          source: {
            name: "Wikipedia — 2025 Marche regional election",
            url: 'https://en.wikipedia.org/wiki/2025_Marche_regional_election',
            accessedOn: '2026-12-23',
            note: "Président et composition actuelle de la région vérifiés le 2026-12-23 sur Wikipedia, Regions of Italy (https://en.wikipedia.org/wiki/Regions_of_Italy).",
          },
        },
      },
    ],
    europeanRepresentation: {
      meps: 24,
      totalCountryMeps: 76,
      europeanGroup: "Conservateurs et réformistes européens (ECR)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
      },
    },
    localImplantation: {
      summary:
        "Premier parti dans 8 des 21 régions et provinces autonomes à leur dernière élection : Piémont, Lombardie, Marches, Latium, Abruzzes, Molise, Basilicate et Sicile. Il compte 181 des 896 conseillers régionaux et préside 3 des 21 régions et provinces autonomes.",
      regionalCouncillors: 181,
      regionalCouncillorsOf: 896,
      source: {
        name: "Wikipedia — Brothers of Italy",
        url: "https://en.wikipedia.org/wiki/Brothers_of_Italy",
        accessedOn: '2026-12-25',
      },
    },
    founded: 2012,
    description:
      "Fondé en 2012 par Giorgia Meloni et d'autres dissidents du Peuple de la Liberté, dans la continuité de l'Alleanza Nazionale et, plus loin, du MSI néofasciste. Premier parti italien depuis les élections de septembre 2022.",
    descriptionSources: [
      {
        name: "Wikipedia — Brothers of Italy",
        url: "https://en.wikipedia.org/wiki/Brothers_of_Italy",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'lega',
    name: 'Lega',
    countryCode: 'IT',
    positioning: 'National-populiste, régionaliste puis nationaliste, droite radicale',
    electoralStatus: 'pouvoir',
    electoralStatusDetail:
      "Partenaire de la coalition gouvernementale de Giorgia Meloni depuis octobre 2022, avec Fratelli d'Italia, Forza Italia et Noi Moderati. Matteo Salvini, secrétaire fédéral du parti, est vice-président du Conseil et ministre des Infrastructures et des Transports ; il avait auparavant été ministre de l'Intérieur de juin 2018 à septembre 2019, période de la politique dite des « ports fermés » aux navires humanitaires en Méditerranée.",
    electoralStatusSource: {
      name: "Wikipedia — Meloni government",
      url: "https://en.wikipedia.org/wiki/Meloni_government",
      accessedOn: '2026-12-25',
    },
    currentSeats: [
      {
        chamber: "Camera dei Deputati",
        seats: 55,
        totalSeats: 400,
        source: {
          name: "Camera dei deputati — composition actuelle des groupes",
          url: "https://www.camera.it/leg19/46",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://www.legaonline.it',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/LegaSalvini' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Lega (Nord) » (Italie)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'remigration',
      source: {
        name: "Il Giornale — « Della Lega la proposta per la remigrazione »",
        url: 'https://www.ilgiornale.it/news/politica/della-lega-la-proposta-per-la-remigrazione/',
        accessedOn: '2026-10-20',
        note: "Le groupe de la Lega au conseil régional de Lombardie a présenté une motion sur la « remigrazione » visant les détenus étrangers (article du 9 août 2026), son chef de groupe Alessandro Corbetta revendiquant le terme pour le parti. Une proposition de loi nationale sur la remigration avait été annoncée en février 2026 par le député Rossano Sasso, qui a quitté la Lega pour Futuro Nazionale quelques jours plus tard. Usage explicite du terme par le parti — critère central de la méthodologie de ce site.",
      },
    },
    actionStatus: {
      tag: 'mesures_concretes',
      source: {
        name: "Normattiva — legge 21 febbraio 2024, n. 14 (protocole Italie-Albanie)",
        url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2024-02-21;14",
        accessedOn: '2026-10-21',
        note: "Membre de la coalition du gouvernement Meloni, qui a adopté les textes suivants, en vigueur : loi du 21 février 2024 n° 14 ratifiant le protocole Italie-Albanie sur la coopération migratoire ; décret-loi du 10 mars 2023 n° 20 sur les flux d'entrée et la lutte contre l'immigration irrégulière, converti par la loi du 5 mai 2023 n° 50 (Normattiva : https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2023-03-10;20).",
      },
    },
    electoralHistory: [
      {
        label: 'Élections générales 2022',
        chamber: 'Camera dei Deputati',
        level: 'national',
        date: '2022-09-25',
        seats: 65,
        totalSeats: 400,
        votePercent: 8.8,
        source: {
          name: 'Groupe d\'études géopolitiques — Parliamentary election in Italy, 25 September 2022',
          url: 'https://geopolitique.eu/en/articles/parliamentary-election-in-italy-25-september-2022/',
          accessedOn: '2026-09-09',
          note: "Recul marqué par rapport à 2018 (-8,5 points), le parti étant supplanté par Fratelli d'Italia comme force dominante de la coalition de droite.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 8,
        totalSeats: 76,
        votePercent: 8.97,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Italie",
          url: 'https://results.elections.europa.eu/en/national-results/italy/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élection régionale de Lombardie 2023",
        chamber: "Conseil régional de Lombardie",
        level: 'regional',
        date: '2023-02-13',
        seats: 14,
        totalSeats: 80,
        votePercent: 16.53,
        source: {
          name: "Wikipedia — 2023 Lombard regional election",
          url: 'https://en.wikipedia.org/wiki/2023_Lombard_regional_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : Attilio Fontana (Lega) préside la région, réélu en février 2023 à la tête de la coalition de centre droit.",
          source: {
            name: "Wikipedia — 2023 Lombard regional election",
            url: 'https://en.wikipedia.org/wiki/2023_Lombard_regional_election',
            accessedOn: '2026-12-23',
            note: "Président et composition actuelle de la région vérifiés le 2026-12-23 sur Wikipedia, Regions of Italy (https://en.wikipedia.org/wiki/Regions_of_Italy).",
          },
        },
      },
      {
        label: "Élection régionale de Vénétie 2025",
        chamber: "Conseil régional de Vénétie",
        level: 'regional',
        date: '2025-11-24',
        seats: 19,
        totalSeats: 51,
        votePercent: 36.28,
        source: {
          name: "Wikipedia — 2025 Venetian regional election",
          url: 'https://en.wikipedia.org/wiki/2025_Venetian_regional_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : Alberto Stefani (Lega) préside la région depuis l'élection de novembre 2025, à la tête de la coalition de centre droit.",
          source: {
            name: "Wikipedia — 2025 Venetian regional election",
            url: 'https://en.wikipedia.org/wiki/2025_Venetian_regional_election',
            accessedOn: '2026-12-23',
            note: "Président et composition actuelle de la région vérifiés le 2026-12-23 sur Wikipedia, Regions of Italy (https://en.wikipedia.org/wiki/Regions_of_Italy).",
          },
        },
      },
      {
        label: "Élection régionale du Frioul-Vénétie Julienne 2023",
        chamber: "Conseil régional du Frioul-Vénétie Julienne",
        level: 'regional',
        date: '2023-04-03',
        seats: 9,
        totalSeats: 48,
        votePercent: 19.02,
        source: {
          name: "Wikipedia — 2023 Friuli-Venezia Giulia regional election",
          url: 'https://en.wikipedia.org/wiki/2023_Friuli-Venezia_Giulia_regional_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : Massimiliano Fedriga (Lega) préside la région, réélu en avril 2023 à la tête de la coalition de centre droit.",
          source: {
            name: "Wikipedia — 2023 Friuli-Venezia Giulia regional election",
            url: 'https://en.wikipedia.org/wiki/2023_Friuli-Venezia_Giulia_regional_election',
            accessedOn: '2026-12-23',
            note: "Président et composition actuelle de la région vérifiés le 2026-12-23 sur Wikipedia, Regions of Italy (https://en.wikipedia.org/wiki/Regions_of_Italy).",
          },
        },
      },
      {
        label: "Élection régionale du Latium 2023",
        chamber: "Conseil régional du Latium",
        level: 'regional',
        date: '2023-02-13',
        seats: 3,
        totalSeats: 51,
        votePercent: 8.52,
        source: {
          name: "Wikipedia — 2023 Lazio regional election",
          url: 'https://en.wikipedia.org/wiki/2023_Lazio_regional_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : membre de la coalition de centre droit qui a porté Francesco Rocca (indépendant) à la présidence en février 2023.",
          source: {
            name: "Wikipedia — 2023 Lazio regional election",
            url: 'https://en.wikipedia.org/wiki/2023_Lazio_regional_election',
            accessedOn: '2026-12-23',
            note: "Président et composition actuelle de la région vérifiés le 2026-12-23 sur Wikipedia, Regions of Italy (https://en.wikipedia.org/wiki/Regions_of_Italy).",
          },
        },
      },
      {
        label: "Élection régionale des Abruzzes 2024",
        chamber: "Conseil régional des Abruzzes",
        level: 'regional',
        date: '2024-03-10',
        seats: 2,
        totalSeats: 31,
        votePercent: 7.56,
        source: {
          name: "Wikipedia — 2024 Abruzzo regional election",
          url: 'https://en.wikipedia.org/wiki/2024_Abruzzo_regional_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : membre de la coalition de centre droit du président Marco Marsilio (FdI).",
          source: {
            name: "Wikipedia — 2024 Abruzzo regional election",
            url: 'https://en.wikipedia.org/wiki/2024_Abruzzo_regional_election',
            accessedOn: '2026-12-23',
            note: "Président et composition actuelle de la région vérifiés le 2026-12-23 sur Wikipedia, Regions of Italy (https://en.wikipedia.org/wiki/Regions_of_Italy).",
          },
        },
      },
      {
        label: "Élection régionale des Marches 2025",
        chamber: "Assemblée législative des Marches",
        level: 'regional',
        date: '2025-09-29',
        seats: 3,
        totalSeats: 31,
        votePercent: 7.37,
        source: {
          name: "Wikipedia — 2025 Marche regional election",
          url: 'https://en.wikipedia.org/wiki/2025_Marche_regional_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : membre de la coalition de centre droit du président Francesco Acquaroli (FdI).",
          source: {
            name: "Wikipedia — 2025 Marche regional election",
            url: 'https://en.wikipedia.org/wiki/2025_Marche_regional_election',
            accessedOn: '2026-12-23',
            note: "Président et composition actuelle de la région vérifiés le 2026-12-23 sur Wikipedia, Regions of Italy (https://en.wikipedia.org/wiki/Regions_of_Italy).",
          },
        },
      },
    ],
    europeanRepresentation: {
      meps: 7,
      totalCountryMeps: 76,
      europeanGroup: "Patriotes pour l'Europe (PfE)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Huit élus en 2024 ; Roberto Vannacci, qui a quitté le parti pour fonder Futuro Nazionale, siège au groupe Europe des nations souveraines (ESN).",
      },
    },
    localImplantation: {
      summary:
        "Préside trois régions du nord de l'Italie, la Lombardie (Attilio Fontana), la Vénétie (Alberto Stefani) et le Frioul-Vénétie Julienne (Massimiliano Fedriga), ainsi que la province autonome de Trente (Maurizio Fugatti). Le parti compte 89 des 896 conseillers régionaux.",
      regionalCouncillors: 89,
      regionalCouncillorsOf: 896,
      source: {
        name: "Wikipedia — Lega (political party)",
        url: "https://en.wikipedia.org/wiki/Lega_(political_party)",
        accessedOn: '2026-12-25',
      },
    },
    founded: 2017,
    description:
      "Créé le 14 décembre 2017 sous le nom de Lega per Salvini Premier, ce parti a pris la suite de la Lega Nord, mouvement régionaliste et autonomiste du nord de l'Italie fondé en 1989. Matteo Salvini, secrétaire de la Lega Nord depuis décembre 2013, l'a étendu à toute l'Italie, sur une ligne anti-immigration et eurosceptique.",
    descriptionSources: [
      {
        name: "Wikipedia — Lega (political party)",
        url: "https://en.wikipedia.org/wiki/Lega_(political_party)",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Lega Nord",
        url: "https://en.wikipedia.org/wiki/Lega_Nord",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'futuro-nazionale',
    name: 'Futuro Nazionale (FN)',
    countryCode: 'IT',
    positioning: 'Extrême droite, national-conservatrice et souverainiste',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Neuf députés sur 400 à la Chambre, aucun sénateur, un eurodéputé, son fondateur Roberto Vannacci, et huit conseillers régionaux. Le 31 mars 2026, ses députés ont voté contre la confiance au gouvernement Meloni, se plaçant dans l'opposition à la coalition de centre-droit, dont le parti se présentait pourtant comme « l'allié naturel ». Il n'a pas encore disputé d'élections générales : ses députés ont été élus en 2022 sous d'autres étiquettes, la plupart sous celle de la Lega. À la législative partielle de Reggio de Calabre, les 27 et 28 septembre 2026, son candidat a obtenu 10,94 % des voix et n'a pas été élu.",
    electoralStatusSource: {
      name: "Wikipedia — National Future (Futuro Nazionale)",
      url: "https://en.wikipedia.org/wiki/National_Future",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipédia — Futuro Nazionale",
        url: "https://it.wikipedia.org/wiki/Futuro_Nazionale",
        accessedOn: '2026-12-25',
      },
      {
        name: "ANSA — Vannacci lascia il Gruppo dei Patrioti per l'Europa al Parlamento europeo",
        url: "https://www.ansa.it/europa/notizie/europarlamento/news/2026/02/03/vannacci-lascia-il-gruppo-dei-patrioti-per-leuropa-al-parlamento-europeo_d4b1c292-491d-4a9f-964a-52b810651abf.html",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Camera dei Deputati",
        seats: 9,
        totalSeats: 400,
        source: {
          name: "Camera dei deputati — composition actuelle des groupes",
          url: "https://www.camera.it/leg19/46",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://www.futuronazionale.it',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/RoVannacci', leader: 'Roberto Vannacci' },
      { platform: 'Instagram', url: 'https://www.instagram.com/futuro_nazionale_ufficiale/' },
    ],
    classificationSource: {
      name: 'Wikipedia — National Future (Futuro Nazionale)',
      url: 'https://en.wikipedia.org/wiki/National_Future',
      accessedOn: '2026-10-20',
      note: "Décrit comme un parti d'extrême droite, nationaliste, national-conservateur et populiste de droite. Absent de The PopuList 4.0 (consulté le 2026-10-20).",
    },
    intention: {
      tag: 'remigration',
      source: {
        name: 'Wikipedia — National Future (Futuro Nazionale)',
        url: 'https://en.wikipedia.org/wiki/National_Future',
        accessedOn: '2026-10-20',
        note: "Selon l'article, le parti adopte une ligne fortement anti-immigration et promeut des « politiques de remigration » visant les personnes qui ne s'assimilent pas aux normes et valeurs culturelles italiennes. Critère (a) de la méthodologie : terme employé par le parti.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Camera dei Deputati — données ouvertes (dati.camera.it), actes de la XIXe législature",
        url: "https://dati.camera.it/sparql",
        accessedOn: '2026-10-20',
        note: "Composante du groupe mixte de la Chambre, créée le 27 mai 2026 avec quatre députés. Aucune des propositions de loi qu'ils ont déposées en premier signataire depuis février 2026 ne porte sur l'immigration.",
      },
    },
    europeanRepresentation: {
      meps: 1,
      totalCountryMeps: 76,
      europeanGroup: "Europe des nations souveraines (ESN)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Roberto Vannacci, élu en 2024 sur la liste de la Lega, a quitté les Patriotes pour l'Europe le 3 février 2026 et siège dans ce groupe depuis le 24 février.",
      },
    },
    localImplantation: {
      summary:
        "Huit conseillers régionaux sur 896, venus d'autres partis. Première candidature sous son propre nom aux municipales de Vigevano (Lombardie), les 24 et 25 mai 2026 : Furio Suvilla arrive quatrième avec 14,21 % des voix. À l'élection partielle de Reggio de Calabre, à l'automne 2026, Domenico Giannetta arrive troisième avec environ 11 %.",
      regionalCouncillors: 8,
      regionalCouncillorsOf: 896,
      source: {
        name: "Wikipedia — National Future",
        url: "https://en.wikipedia.org/wiki/National_Future",
        accessedOn: '2026-12-25',
      },
    },
    founded: 2026,
    description:
      "Fondé le 6 février 2026 par Roberto Vannacci, général de division à la retraite devenu eurodéputé, trois jours après sa rupture avec la Lega dont il était vice-secrétaire — l'aboutissement de mois de tensions internes sur ses positions. Révélé au grand public par son livre « Il mondo al contrario » (2023), qui lui avait valu une sanction disciplinaire de l'armée italienne. Le parti revendique plus de 160 000 adhérents.",
    descriptionSources: [
      {
        name: "Wikipedia — National Future",
        url: "https://en.wikipedia.org/wiki/National_Future",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Roberto Vannacci",
        url: "https://en.wikipedia.org/wiki/Roberto_Vannacci",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'pvv',
    name: 'Partij voor de Vrijheid (PVV)',
    countryCode: 'NL',
    positioning: 'National-populiste, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Dix-neuf sièges à la Tweede Kamer : sept des 26 députés élus le 29 octobre 2025 ont quitté le groupe le 20 janvier 2026 pour former le leur, autour de Gidi Markuszower. Le PVV est depuis le deuxième groupe d'opposition, derrière PRO (Progressief Nederland, 20 sièges). Membre de la coalition gouvernementale (cabinet Schoof) de juillet 2024 à juin 2025, il en était sorti faute d'accord sur un durcissement supplémentaire de la politique d'asile. Arrivé à égalité de sièges avec D66 en octobre 2025, il a été exclu des négociations de coalition ; le cabinet Jetten (D66-VVD-CDA, minoritaire) a prêté serment le 23 février 2026.",
    electoralStatusSource: {
      name: "Tweede Kamer, données ouvertes — groupes parlementaires (fracties)",
      url: "https://gegevensmagazijn.tweedekamer.nl/OData/v4/2.0/Fractie",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "NOS — Opstand tegen Wilders: zeven PVV'ers beginnen eigen fractie",
        url: "https://nos.nl/artikel/2598974-opstand-tegen-wilders-zeven-pvv-ers-beginnen-eigen-fractie",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Jetten cabinet",
        url: "https://en.wikipedia.org/wiki/Jetten_cabinet",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Tweede Kamer",
        seats: 19,
        totalSeats: 150,
        source: {
          name: "Tweede Kamer, données ouvertes — groupes parlementaires (fracties)",
          url: "https://gegevensmagazijn.tweedekamer.nl/OData/v4/2.0/Fractie",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://www.pvv.nl',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/geertwilderspvv', leader: 'Geert Wilders' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Partij voor de Vrijheid » (Pays-Bas)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'remigration',
      source: {
        name: 'Follow the Money',
        url: 'https://www.ftm.nl/artikelen/vier-partijen-hebben-deportatie-van-migranten-in-hun-verkiezingsprogramma-staan',
        accessedOn: '2026-10-20',
        note: "Selon Follow the Money (10 octobre 2025), le programme électoral du PVV plaide pour la « remigration » de personnes issues de l'immigration, avec un dispositif de départ volontaire (« Wie dit land wil verlaten, krijgt die kans ») ; en janvier 2021, le parti réclamait déjà un ministère consacré à la remigration. Critère (a) de la méthodologie.",
      },
    },
    actionStatus: {
      tag: 'mesures_concretes',
      source: {
        name: "Eerste Kamer — Wet invoering tweestatusstelsel (36.703)",
        url: 'https://www.eerstekamer.nl/wetsvoorstel/36703_wet_invoering',
        accessedOn: '2026-10-20',
        note: "Loi instaurant un double statut d'asile et durcissant le regroupement familial, déposée le 7 mars 2025 par la ministre de l'Asile et des Migrations Marjolein Faber (PVV), adoptée par le Sénat le 21 avril 2026 (41 voix contre 34) et publiée le 9 juin 2026 ; son entrée en vigueur est fixée par décret royal. La loi de mesures d'urgence sur l'asile (Asielnoodmaatregelenwet, 36.704), déposée le même jour, a été rejetée par le Sénat le 21 avril 2026 (44 voix contre 31).",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives anticipées 2025',
        chamber: 'Tweede Kamer',
        level: 'national',
        date: '2025-10-29',
        seats: 26,
        totalSeats: 150,
        votePercent: 16.66,
        source: {
          name: "Kiesraad — Verkiezingsuitslagen, Tweede Kamer 29 oktober 2025",
          url: "https://www.verkiezingsuitslagen.nl/verkiezingen/detail/TK20251029",
          accessedOn: '2026-12-25',
          note: "Arrivé à égalité de sièges avec D66, qui a finalement été désigné premier parti sur la base du nombre de voix et a formé le gouvernement sans le PVV.",
        },
      },
      {
        label: 'Élections législatives 2023',
        chamber: 'Tweede Kamer',
        level: 'national',
        date: '2023-11-22',
        seats: 37,
        totalSeats: 150,
        votePercent: 23.49,
        source: {
          name: "Kiesraad — Verkiezingsuitslagen, Tweede Kamer 22 november 2023",
          url: "https://www.verkiezingsuitslagen.nl/verkiezingen/detail/TK20231122",
          accessedOn: '2026-12-25',
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-06',
        seats: 6,
        totalSeats: 31,
        votePercent: 16.97,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Pays-Bas",
          url: 'https://results.elections.europa.eu/en/national-results/netherlands/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élections provinciales 2023",
        chamber: "Conseils provinciaux (12 provinces)",
        level: 'regional',
        date: '2023-03-15',
        seats: 34,
        totalSeats: 572,
        votePercent: 5.76,
        source: {
          name: "Wikipedia — 2023 Dutch provincial elections",
          url: 'https://en.wikipedia.org/wiki/2023_Dutch_provincial_elections',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 6,
      totalCountryMeps: 31,
      europeanGroup: "Patriotes pour l'Europe (PfE)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
      },
    },
    localImplantation: {
      summary:
        "Aux élections municipales du 18 mars 2026, le PVV s'est présenté dans une quarantaine des 340 communes appelées à voter. Il obtient 1,21 % des voix et 101 sièges de conseillers municipaux, 40 de plus qu'en 2022.",
      localCouncillors: 101,
      source: {
        name: "Wikipedia — 2026 Dutch municipal elections",
        url: "https://en.wikipedia.org/wiki/2026_Dutch_municipal_elections",
        accessedOn: '2026-12-25',
      },
      moreSources: [
        {
          name: "Wikipedia — Nederlandse gemeenteraadsverkiezingen 2026",
          url: "https://nl.wikipedia.org/wiki/Nederlandse_gemeenteraadsverkiezingen_2026",
          accessedOn: '2026-12-25',
        },
        {
          name: "NH Nieuws — PVV doet niet mee aan gemeenteraadsverkiezingen in Zandvoort en Velsen",
          url: "https://www.nhnieuws.nl/nieuws/354928/pvv-doet-niet-mee-aan-gemeenteraadsverkiezingen-in-zandvoort-en-velsen",
          accessedOn: '2026-12-25',
        },
      ],
    },
    founded: 2006,
    description:
      'Fondé par Geert Wilders en 2006. Parti à adhérent unique (Wilders en est le seul membre officiel), structure atypique parmi les partis néerlandais.',
    descriptionSources: [
      {
        name: "Wikipedia — Party for Freedom",
        url: "https://en.wikipedia.org/wiki/Party_for_Freedom",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'ja21',
    name: 'JA21',
    countryCode: 'NL',
    positioning: 'National-conservateur, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Neuf sièges à la Tweede Kamer depuis les élections anticipées du 29 octobre 2025, contre un seul en 2023. Parti d'opposition, non associé au gouvernement minoritaire Jetten (D66-VVD-CDA) formé en février 2026.",
    electoralStatusSource: {
      name: "Tweede Kamer, données ouvertes — groupes parlementaires (fracties)",
      url: "https://gegevensmagazijn.tweedekamer.nl/OData/v4/2.0/Fractie",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — Jetten cabinet",
        url: "https://en.wikipedia.org/wiki/Jetten_cabinet",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Tweede Kamer",
        seats: 9,
        totalSeats: 150,
        source: {
          name: "Tweede Kamer, données ouvertes — groupes parlementaires (fracties)",
          url: "https://gegevensmagazijn.tweedekamer.nl/OData/v4/2.0/Fractie",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://ja21.nl',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/JuisteAntwoord' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Juiste Antwoord 21 » (Pays-Bas)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: "Tweede Kamer — initiative de loi 2026Z11062 (registre officiel, données ouvertes)",
        url: "https://gegevensmagazijn.tweedekamer.nl/OData/v4/2.0/Zaak?$filter=Nummer%20eq%20%272026Z11062%27",
        accessedOn: '2026-10-20',
        note: "Ses députés ont cosigné en 2026 deux initiatives de loi : l'abrogation de la loi sur la répartition de l'accueil des demandeurs d'asile entre communes (« Spreidingswet ») et la fin de la priorité au logement pour les réfugiés statutaires.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Tweede Kamer — initiative de loi 2026Z11062 (registre officiel, données ouvertes)",
        url: 'https://gegevensmagazijn.tweedekamer.nl/OData/v4/2.0/Zaak?$filter=Nummer%20eq%20%272026Z11062%27',
        accessedOn: '2026-10-20',
        note: "Parti d'opposition. Des députés JA21 ont cosigné deux initiatives de loi encore pendantes : l'abrogation de la loi sur la répartition de l'accueil des demandeurs d'asile entre communes (« Spreidingswet », déposée le 27 mai 2026 avec FvD et BBB) et l'interdiction de la priorité au logement pour les réfugiés statutaires (23 avril 2026). Aucune n'a été adoptée.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives anticipées 2025',
        chamber: 'Tweede Kamer',
        level: 'national',
        date: '2025-10-29',
        seats: 9,
        totalSeats: 150,
        votePercent: 5.95,
        source: {
          name: 'Wikipedia — 2025 Dutch general election',
          url: 'https://en.wikipedia.org/wiki/2025_Dutch_general_election',
          accessedOn: '2026-09-09',
        },
      },
      {
        label: 'Élections législatives 2023',
        chamber: 'Tweede Kamer',
        level: 'national',
        date: '2023-11-22',
        seats: 1,
        totalSeats: 150,
        votePercent: 0.68,
        source: {
          name: 'Wikipedia — 2023 Dutch general election',
          url: 'https://en.wikipedia.org/wiki/2023_Dutch_general_election',
          accessedOn: '2026-09-09',
          note: "Recul marqué par rapport à 2021 (3 sièges), avant le fort rebond de 2025.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-06',
        seats: 0,
        totalSeats: 31,
        votePercent: 0.65,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Pays-Bas",
          url: 'https://results.elections.europa.eu/en/national-results/netherlands/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élections provinciales 2023",
        chamber: "Conseils provinciaux (12 provinces)",
        level: 'regional',
        date: '2023-03-15',
        seats: 22,
        totalSeats: 572,
        votePercent: 4.4,
        source: {
          name: "Wikipedia — 2023 Dutch provincial elections",
          url: 'https://en.wikipedia.org/wiki/2023_Dutch_provincial_elections',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 0,
      totalCountryMeps: 31,
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
      },
    },
    founded: 2020,
    description:
      "Fondé en 2020 par Joost Eerdmans et Annabel Nanninga, dissidents de Forum voor Democratie (FvD). Dirigé par Joost Eerdmans.",
    descriptionSources: [
      {
        name: "Wikipedia — JA21",
        url: "https://en.wikipedia.org/wiki/JA21",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'fvd',
    name: 'Forum voor Democratie (FvD)',
    countryCode: 'NL',
    positioning: 'National-populiste, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Sept sièges à la Tweede Kamer depuis les élections anticipées du 29 octobre 2025, contre trois auparavant. Aux élections municipales de mars 2026 : 299 sièges de conseillers municipaux, contre 55 avant le scrutin, la plus forte progression de tous les partis. Parti d'opposition, non associé au gouvernement minoritaire Jetten (D66-VVD-CDA).",
    electoralStatusSource: {
      name: "Tweede Kamer, données ouvertes — groupes parlementaires (fracties)",
      url: "https://gegevensmagazijn.tweedekamer.nl/OData/v4/2.0/Fractie",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "AlleCijfers.nl — Verkiezingsuitslagen voor FvD",
        url: "https://allecijfers.nl/politieke-partij/fvd/",
        accessedOn: '2026-09-09',
      },
      {
        name: "Wikipedia — Jetten cabinet",
        url: "https://en.wikipedia.org/wiki/Jetten_cabinet",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Tweede Kamer",
        seats: 7,
        totalSeats: 150,
        source: {
          name: "Tweede Kamer, données ouvertes — groupes parlementaires (fracties)",
          url: "https://gegevensmagazijn.tweedekamer.nl/OData/v4/2.0/Fractie",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://fvd.nl',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/fvdemocratie' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Forum voor Democratie » (Pays-Bas)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'remigration',
      source: {
        name: 'nl.wikipedia.org — Forum voor Democratie',
        url: 'https://nl.wikipedia.org/wiki/Forum_voor_Democratie',
        accessedOn: '2026-10-20',
        note: "Selon l'article de Wikipédia en néerlandais, le parti défend, outre la réduction de l'immigration, la « remigratie door middel van financiële prikkels » (remigration au moyen d'incitations financières). Critère (a) de la méthodologie : terme employé par le parti.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Tweede Kamer — initiative de loi 2026Z11062 (registre officiel, données ouvertes)",
        url: 'https://gegevensmagazijn.tweedekamer.nl/OData/v4/2.0/Zaak?$filter=Nummer%20eq%20%272026Z11062%27',
        accessedOn: '2026-10-20',
        note: "Parti d'opposition. Un député FvD a cosigné le 27 mai 2026 une initiative de loi abrogeant la loi sur la répartition de l'accueil des demandeurs d'asile entre communes (« Spreidingswet ») ; elle n'a pas été adoptée à ce jour.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives anticipées 2025',
        chamber: 'Tweede Kamer',
        level: 'national',
        date: '2025-10-29',
        seats: 7,
        totalSeats: 150,
        votePercent: 4.54,
        source: {
          name: "Kiesraad — Verkiezingsuitslagen, Tweede Kamer 29 oktober 2025",
          url: "https://www.verkiezingsuitslagen.nl/verkiezingen/detail/TK20251029",
          accessedOn: '2026-12-25',
          note: "Plus du double du nombre de sièges obtenus en 2023 (3 sièges).",
        },
      },
      {
        label: 'Élections législatives 2023',
        chamber: 'Tweede Kamer',
        level: 'national',
        date: '2023-11-22',
        seats: 3,
        totalSeats: 150,
        votePercent: 2.23,
        source: {
          name: "Kiesraad — Verkiezingsuitslagen, Tweede Kamer 22 november 2023",
          url: "https://www.verkiezingsuitslagen.nl/verkiezingen/detail/TK20231122",
          accessedOn: '2026-12-25',
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-06',
        seats: 0,
        totalSeats: 31,
        votePercent: 2.49,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Pays-Bas",
          url: 'https://results.elections.europa.eu/en/national-results/netherlands/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élections provinciales 2023",
        chamber: "Conseils provinciaux (12 provinces)",
        level: 'regional',
        date: '2023-03-15',
        seats: 15,
        totalSeats: 572,
        votePercent: 3.07,
        source: {
          name: "Wikipedia — 2023 Dutch provincial elections",
          url: 'https://en.wikipedia.org/wiki/2023_Dutch_provincial_elections',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 0,
      totalCountryMeps: 31,
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Le parti avait eu trois élus en 2019. Il reste affilié au parti européen Europe des nations souveraines (ESN).",
      },
    },
    localImplantation: {
      summary:
        "En mars 2026 : 299 conseillers municipaux (contre 55 avant le scrutin), le parti passant de 3,6% à 8,4% de moyenne dans les communes où il se présentait déjà, avec ses meilleurs scores dans le nord du pays (Drenthe, Groningue, Frise).",
      source: {
        name: 'StukRoodVlees — Waarom deed Forum het zo goed bij de Raadsverkiezingen?',
        url: 'https://stukroodvlees.nl/waarom-deed-forum-het-zo-goed-bij-de-raadsverkiezingen/',
        accessedOn: '2026-09-09',
      },
    },
    founded: 2016,
    description:
      "Fondé en 2016 par Thierry Baudet et Henk Otten sur une ligne eurosceptique et conservatrice, réorientée vers un populisme plus radical à partir de 2020. Baudet en reste le président malgré plusieurs scissions internes.",
    descriptionSources: [
      {
        name: "Wikipedia — Forum for Democracy",
        url: "https://en.wikipedia.org/wiki/Forum_for_Democracy",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'gop-trump',
    name: 'Parti républicain (GOP) — administration Trump',
    countryCode: 'US',
    positioning: 'Coalition de droite ; aile national-populiste dominante depuis 2024',
    electoralStatus: 'pouvoir',
    electoralStatusDetail:
      "Contrôle la présidence (Donald Trump depuis le 20 janvier 2025) et, jusqu'au 3 janvier 2027, les deux chambres du 119e Congrès : 218 sièges sur 435 à la Chambre des représentants, où trois sièges sont vacants, et 52 sur 100 au Sénat. Aux élections de mi-mandat du 3 novembre 2026, le parti a perdu la majorité dans les deux chambres pour le 120e Congrès, qui siège à partir du 3 janvier 2027.",
    electoralStatusSource: {
      name: "Office of the Clerk, U.S. House of Representatives — Members",
      url: "https://clerk.house.gov/Members",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "U.S. Senate — Senators Contact Information",
        url: "https://www.senate.gov/general/contact_information/senators_cfm.xml",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — 2026 United States House of Representatives elections",
        url: "https://en.wikipedia.org/wiki/2026_United_States_House_of_Representatives_elections",
        accessedOn: '2026-12-01',
      },
    ],
    officialWebsite: 'https://www.gop.com',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/GOP' },
    ],
    classificationSource: {
      name: "The American Presidency Project (UC Santa Barbara) — 2024 Republican Party Platform",
      url: 'https://www.presidency.ucsb.edu/documents/2024-republican-party-platform',
      accessedOn: '2026-10-20',
      note: "Aucun des jeux de données de référence ne couvre les États-Unis (The PopuList se limite à l'Europe, ParlGov n'inclut pas les États-Unis). Inclusion sur autodéclaration : les deux premiers des vingt engagements du programme adopté le 15 juillet 2024 sont « Seal the border, and stop the migrant invasion » et « Carry out the largest deportation operation in American history ».",
    },
    intention: {
      tag: 'remigration',
      source: {
        name: "NPR — 'Remigration,' once a fringe idea, becomes a mantra for the Trump administration",
        url: 'https://www.npr.org/2025/12/09/nx-s1-5630505/remigration-once-a-fringe-idea-becomes-a-mantra-for-the-trump-administration',
        accessedOn: '2026-10-20',
        note: "Usage du terme par l'administration du parti : le plan de réorganisation du département d'État présenté en mai 2025 crée un « Office of Remigration », et le département de la Sécurité intérieure (DHS) a appelé à la « remigration » sur ses réseaux sociaux ; le 27 novembre 2025, Donald Trump a écrit que seule une « reverse migration » pourrait remédier à la situation (article du 9 décembre 2025). Critère (a) de la méthodologie : terme employé par le parti ou ses dirigeants.",
      },
    },
    actionStatus: {
      tag: 'mesures_concretes',
      source: {
        name: "ABC7 — DHS increasing self-deportation stipend from $1,000 to $2,600",
        url: "https://abc7news.com/18444117",
        accessedOn: '2026-10-21',
        note: "Mesures administratives en vigueur, sans vote du Congrès : programme de départ volontaire par l'application CBP Home, dont l'aide au départ a été portée de 1 000 à 2 600 dollars en janvier 2026. Le DHS revendique 2,2 millions de départs « volontaires » depuis janvier 2025 et 675 000 expulsions la première année ; la Brookings Institution estime les expulsions de 2025 entre 310 000 et 315 000 (article du 21 janvier 2026).",
      },
    },
    actionStatusHistory: [
      {
        date: '2026-06-30',
        tag: 'mesures_concretes_abrogee',
        note: "Le décret présidentiel 14160 (20 janvier 2025), qui visait à mettre fin au droit du sol pour les enfants de parents sans statut légal ou en séjour temporaire, a été invalidé par la Cour suprême le 30 juin 2026 (Trump v. Barbara) au titre de la clause de citoyenneté du 14e amendement.",
        source: {
          name: "National Law Review — Supreme Court Strikes Down Birthright Citizenship Executive Order",
          url: "https://natlawreview.com/article/supreme-court-upholds-birthright-citizenship-rejecting-executive-order",
          accessedOn: '2026-10-21',
        },
      },
    ],
    electoralHistory: [
      {
        label: "Élections de mi-mandat 2026 — Chambre des représentants",
        chamber: 'Chambre des représentants',
        level: 'national',
        date: '2026-11-03',
        seats: 175,
        totalSeats: 435,
        votePercent: 42.1,
        source: {
          name: "Wikipedia — 2026 United States House of Representatives elections",
          url: "https://en.wikipedia.org/wiki/2026_United_States_House_of_Representatives_elections",
          accessedOn: '2026-12-22',
          note: "Résultat définitif après les seconds tours de Louisiane : 260 sièges démocrates, 175 républicains, pour le 120e Congrès qui siège à partir du 3 janvier 2027.",
        },
      },
      {
        label: "Élections de mi-mandat 2026 — Sénat",
        chamber: 'Sénat',
        level: 'national',
        date: '2026-11-03',
        seats: 44,
        totalSeats: 100,
        source: {
          name: "Wikipedia — 2026 United States Senate elections",
          url: "https://en.wikipedia.org/wiki/2026_United_States_Senate_elections",
          accessedOn: '2026-12-22',
          note: "Composition du Sénat à partir du 3 janvier 2027, un tiers des sièges ayant été renouvelé : 44 républicains, 54 démocrates et 2 indépendants qui siègent avec eux.",
        },
      },
      {
        label: 'Élections au Congrès 2024 — Chambre des représentants',
        chamber: 'Chambre des représentants',
        level: 'national',
        date: '2024-11-05',
        seats: 220,
        totalSeats: 435,
        source: {
          name: 'Ballotpedia — Election results, 2024: U.S. Congress',
          url: 'https://ballotpedia.org/Election_results,_2024:_U.S._Congress',
          accessedOn: '2026-09-09',
        },
      },
      {
        label: 'Élections au Congrès 2024 — Sénat',
        chamber: 'Sénat',
        level: 'national',
        date: '2024-11-05',
        seats: 53,
        totalSeats: 100,
        source: {
          name: "Wikipedia — 2024 United States Senate elections",
          url: "https://en.wikipedia.org/wiki/2024_United_States_Senate_elections",
          accessedOn: '2026-12-25',
          note: "Composition du Sénat à partir du 3 janvier 2025, un tiers des sièges ayant été renouvelé : 53 républicains, 45 démocrates et 2 indépendants qui siègent avec eux.",
        },
      },
    ],
    localImplantation: {
      summary:
        "27 gouverneurs d'État sur 50 au lendemain de l'élection de 2024, ramenés à 26 après les élections de novembre 2025 (la Virginie et le New Jersey étant repassés démocrates). Aux élections du 3 novembre 2026, le parti tombe à 20 gouverneurs contre 30 démocrates, à compter des prises de fonction de 2027.",
      source: {
        name: 'Wikipedia — 2026 United States gubernatorial elections',
        url: 'https://en.wikipedia.org/wiki/2026_United_States_gubernatorial_elections',
        accessedOn: '2026-12-01',
      },
    },
    founded: 1854,
    description:
      "Contrairement aux autres fiches de cet annuaire, le Parti républicain est une coalition large et non un parti anti-immigration mono-thématique. Son inclusion reflète les priorités explicitement affichées dans son programme officiel 2024 et les mesures prises depuis par l'administration Trump, pas une classification de l'ensemble du parti sur toute son histoire.",
    descriptionSources: [
      {
        name: "Wikipedia — Republican Party (United States)",
        url: "https://en.wikipedia.org/wiki/Republican_Party_(United_States)",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'sverigedemokraterna',
    name: 'Sverigedemokraterna (SD)',
    countryCode: 'SE',
    positioning: 'National-conservateur, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Troisième parti du Riksdag : 17,48 % des voix et 62 sièges sur 349 aux élections du 13 septembre 2026, contre 20,5 % et 73 sièges en 2022, son premier recul depuis son entrée au Riksdag en 2010. Le parti, qui soutenait sans y participer la coalition de droite depuis l'accord de Tidö (octobre 2022), avec une influence directe sur la politique migratoire, devait entrer au gouvernement en cas de victoire ; le bloc a été battu de trois sièges (173 contre 176). Après deux mois et demi de négociations, Ulf Kristersson (Modérés) a été réélu Premier ministre le 30 novembre, SD s'abstenant sans poser de conditions politiques. Son gouvernement minoritaire (Modérés, Centre, Chrétiens-démocrates et Libéraux), en fonction depuis le 4 décembre 2026, laisse SD dans l'opposition.",
    electoralStatusSource: {
      name: "Wikipédia — Regeringen Kristersson II",
      url: "https://sv.wikipedia.org/wiki/Regeringen_Kristersson_II",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Euronews — Swedish MPs elect Ulf Kristersson to second term as prime minister",
        url: "https://www.euronews.com/2026/11/30/swedish-lawmakers-elect-ulf-kristersson-to-second-term-as-prime-minister",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — 2026 Swedish general election",
        url: "https://en.wikipedia.org/wiki/2026_Swedish_general_election",
        accessedOn: '2026-10-05',
      },
    ],
    currentSeats: [
      {
        chamber: "Riksdag",
        seats: 62,
        totalSeats: 349,
        source: {
          name: "Sveriges riksdag, données ouvertes — députés SD en exercice",
          url: "https://data.riksdagen.se/personlista/?iid=&fnamn=&enamn=&f_ar=&kn=&parti=SD&valkrets=&rdlstatus=tjanst&org=&utformat=json&termlista=",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://sd.se',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/sdriks' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Sverigedemokraterna » (Suède)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste depuis 2001 et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'remigration',
      source: {
        name: "Migrationsverket — Återvandringsbidraget höjs den 1 januari 2026",
        url: "https://www.migrationsverket.se/nyhetsarkiv/nyhetsarkiv/2025-10-31-atervandringsbidraget-hojs-den-1-januari-2026.html",
        accessedOn: '2026-10-20',
        note: "L'aide au retour (återvandringsbidrag) passe le 1er janvier 2026 à 350 000 couronnes par adulte, 25 000 par enfant, 500 000 par couple et 600 000 par foyer, pour les personnes ayant obtenu au plus tard le 12 septembre 2024 un titre de séjour au titre de la protection. Incitation financière au départ de personnes en séjour régulier : critère (b) de la méthodologie.",
      },
    },
    actionStatus: {
      tag: 'mesures_concretes',
      source: {
        name: "Migrationsverket — Återvandringsbidraget höjs den 1 januari 2026",
        url: "https://www.migrationsverket.se/nyhetsarkiv/nyhetsarkiv/2025-10-31-atervandringsbidraget-hojs-den-1-januari-2026.html",
        accessedOn: '2026-10-21',
        note: "Aide au retour relevée, en vigueur depuis le 1er janvier 2026 (Migrationsverket). La réforme a été lancée par la directive du 26 octobre 2023 (Dir. 2023:151 : https://www.regeringen.se/contentassets/73ed5c84dbda4bba89289e467ff31632/oversyn-av-incitamentsstrukturerna-for-frivillig-atervandring-dir.-2023151.pdf), qui s'inscrit dans l'accord de Tidö conclu entre les partis du gouvernement et SD : accord de soutien écrit au sens de la méthodologie.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2026',
        chamber: 'Riksdag',
        level: 'national',
        date: '2026-09-13',
        seats: 62,
        totalSeats: 349,
        votePercent: 17.48,
        source: {
          name: 'Wikipedia — 2026 Swedish general election',
          url: 'https://en.wikipedia.org/wiki/2026_Swedish_general_election',
          accessedOn: '2026-09-15',
          note: "Perte de 11 sièges, retour au niveau de 2018 et rétrogradation à la troisième place derrière les Modérés (19,85 %, 70 sièges). Participation : 84,9 %. Résultat définitif certifié le 17 septembre 2026.",
        },
      },
      {
        label: 'Élections législatives 2022',
        chamber: 'Riksdag',
        level: 'national',
        date: '2022-09-11',
        seats: 73,
        totalSeats: 349,
        votePercent: 20.5,
        source: {
          name: 'Valmyndigheten (Autorité électorale suédoise)',
          url: 'https://www.val.se/english/election-results/elections-to-the-riksdag-and-regional-and-municipal-councils/election-results-2022',
          accessedOn: '2026-09-09',
          note: "Devient le deuxième parti du pays, dépassant les Modérés pour la première fois de son histoire.",
        },
      },
      {
        label: 'Élections législatives 2018',
        chamber: 'Riksdag',
        level: 'national',
        date: '2018-09-09',
        seats: 62,
        totalSeats: 349,
        votePercent: 17.53,
        source: {
          name: "Wikipedia — 2018 Swedish general election",
          url: 'https://en.wikipedia.org/wiki/2018_Swedish_general_election',
          accessedOn: '2026-09-15',
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 3,
        totalSeats: 21,
        votePercent: 13.17,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Suède",
          url: 'https://results.elections.europa.eu/en/national-results/sweden/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 3,
      totalCountryMeps: 21,
      europeanGroup: "Conservateurs et réformistes européens (ECR)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
      },
    },
    localImplantation: {
      summary:
        "Aux élections locales du 13 septembre 2026, le parti obtient 13,4 % des voix et 1 950 des 12 536 sièges de conseillers municipaux, 141 de moins qu'en 2022. Dans les régions : 13,8 % des voix et 253 des 1 720 sièges, 22 de moins.",
      regionalCouncillors: 253,
      regionalCouncillorsOf: 1720,
      localCouncillors: 1950,
      source: {
        name: "Wikipedia — 2026 Swedish local elections",
        url: "https://en.wikipedia.org/wiki/2026_Swedish_local_elections",
        accessedOn: '2026-12-25',
      },
    },
    founded: 1988,
    description:
      "Fondé en 1988, avec des origines documentées dans des mouvements d'extrême droite et néonazis suédois. Le parti a commencé à s'en éloigner à la fin des années 1990 et a présenté des excuses officielles en 2025. Dirigé par Jimmie Åkesson depuis 2005.",
    descriptionSources: [
      {
        name: "Wikipedia — Sweden Democrats",
        url: "https://en.wikipedia.org/wiki/Sweden_Democrats",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'fpo',
    name: 'Freiheitliche Partei Österreichs (FPÖ)',
    countryCode: 'AT',
    positioning: 'National-populiste, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Premier parti aux élections législatives de septembre 2024, pour la première fois de son histoire, mais resté dans l'opposition : les négociations de coalition menées par Herbert Kickl avec l'ÖVP ont échoué début 2025. Le gouvernement Stocker (ÖVP, SPÖ et NEOS), qui a prêté serment le 3 mars 2025, est toujours en fonction.",
    electoralStatusSource: {
      name: "Wikipedia — Stocker government",
      url: "https://en.wikipedia.org/wiki/Stocker_government",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Euronews — Centre-right ÖVP's Christian Stocker sworn in as Austrian chancellor",
        url: "https://www.euronews.com/2025/03/03/centre-right-ovps-christian-stocker-sworn-in-as-new-austrian-chancellor",
        accessedOn: '2026-08-18',
      },
    ],
    currentSeats: [
      {
        chamber: "Nationalrat",
        seats: 57,
        totalSeats: 183,
        source: {
          name: "Wikipedia — Freedom Party of Austria",
          url: "https://en.wikipedia.org/wiki/Freedom_Party_of_Austria",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://www.fpoe.at',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/fpoe_at' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Freiheitliche Partei Österreichs » (Autriche)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'remigration',
      source: {
        name: 'NZZ / 20 Minuten',
        url: 'https://www.20min.ch/story/wahlen-oesterreich-remigration-und-asylstopp-was-will-fpoe-chef-herbert-kickl-103192636',
        accessedOn: '2026-10-20',
        note: "Le terme « Remigration » fait partie du vocabulaire habituel de Herbert Kickl, qui l'emploie pour désigner le retour « de toutes les personnes immigrées » (20 Minuten, 29 septembre 2024). Critère (a) de la méthodologie. Le programme électoral de 2024 prévoyait de suspendre le droit d'asile par une loi d'urgence.",
      },
    },
    actionStatus: {
      tag: 'mesures_concretes',
      source: {
        name: "RIS — BFA-Verfahrensgesetz § 39 « Sicherstellen von Beweismitteln und Bargeld », texte consolidé",
        url: "https://www.ris.bka.gv.at/eli/bgbl/i/2012/87/P39/NOR40278170",
        accessedOn: '2026-10-20',
        note: "Loi de 2018 sur le droit des étrangers (FrÄG 2018, BGBl. I Nr. 56/2018), projet du gouvernement ÖVP-FPÖ dont le ministère de l'Intérieur était tenu par Herbert Kickl (FPÖ), adoptée en juillet 2018 : saisie de l'argent liquide des demandeurs d'asile jusqu'à 840 €, lecture de leurs téléphones en cas de doute sur leur identité ou leur itinéraire, délai minimal de naturalisation des réfugiés porté de six à dix ans (Parlement autrichien : https://www.parlament.gv.at/aktuelles/pk/jahr_2018/pk0870). Les articles 39 et 39a de la loi BFA-VG qui en sont issus figurent toujours dans le texte consolidé, modifié en dernier lieu en 2026. Le parti est dans l'opposition depuis 2019 ; son programme de 2024 prévoit la fin des demandes d'asile en Autriche.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2024',
        chamber: 'Nationalrat',
        level: 'national',
        date: '2024-09-29',
        seats: 57,
        totalSeats: 183,
        votePercent: 28.85,
        source: {
          name: "Wikipedia — 2024 Austrian legislative election",
          url: 'https://en.wikipedia.org/wiki/2024_Austrian_legislative_election',
          accessedOn: '2026-09-15',
          note: "Meilleur résultat de l'histoire du parti, en hausse de 26 sièges par rapport à 2019.",
        },
      },
      {
        label: 'Élections législatives 2019',
        chamber: 'Nationalrat',
        level: 'national',
        date: '2019-09-29',
        seats: 31,
        totalSeats: 183,
        votePercent: 16.17,
        source: {
          name: "Wikipedia — 2019 Austrian legislative election",
          url: 'https://en.wikipedia.org/wiki/2019_Austrian_legislative_election',
          accessedOn: '2026-09-15',
          note: "Une version antérieure de cette fiche indiquait 30 sièges : le FPÖ en a obtenu 31, chiffre confirmé par l'article sur le scrutin de 2024, qui décrit un gain de 26 sièges pour atteindre 57. Chute de près de dix points après l'affaire d'Ibiza.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 6,
        totalSeats: 20,
        votePercent: 25.36,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Autriche",
          url: 'https://results.elections.europa.eu/en/national-results/austria/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élection régionale de Styrie 2024",
        chamber: "Landtag de Styrie",
        level: 'regional',
        date: '2024-11-24',
        seats: 17,
        totalSeats: 48,
        votePercent: 34.8,
        source: {
          name: "Wikipedia — 2024 Styrian state election",
          url: 'https://en.wikipedia.org/wiki/2024_Styrian_state_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : Mario Kunasek (FPÖ) gouverne la Styrie à la tête d'une coalition FPÖ–ÖVP investie le 18 décembre 2024, premier gouverneur FPÖ de ce Land.",
          source: {
            name: "Wikipedia — 2024 Styrian state election",
            url: 'https://en.wikipedia.org/wiki/2024_Styrian_state_election',
            accessedOn: '2026-12-23',
            note: "Composition actuelle du gouvernement du Land vérifiée le 2026-12-23 sur Wikipedia, States of Austria (https://en.wikipedia.org/wiki/States_of_Austria).",
          },
        },
      },
      {
        label: "Élection régionale du Vorarlberg 2024",
        chamber: "Landtag du Vorarlberg",
        level: 'regional',
        date: '2024-10-13',
        seats: 11,
        totalSeats: 36,
        votePercent: 28,
        source: {
          name: "Wikipedia — 2024 Vorarlberg state election",
          url: 'https://en.wikipedia.org/wiki/2024_Vorarlberg_state_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : partenaire minoritaire de la coalition ÖVP–FPÖ investie le 6 novembre 2024, sous le gouverneur Markus Wallner (ÖVP).",
          source: {
            name: "Wikipedia — 2024 Vorarlberg state election",
            url: 'https://en.wikipedia.org/wiki/2024_Vorarlberg_state_election',
            accessedOn: '2026-12-23',
            note: "Composition actuelle du gouvernement du Land vérifiée le 2026-12-23 sur Wikipedia, States of Austria (https://en.wikipedia.org/wiki/States_of_Austria).",
          },
        },
      },
      {
        label: "Élection régionale de Vienne 2025",
        chamber: "Landtag de Vienne",
        level: 'regional',
        date: '2025-04-27',
        seats: 22,
        totalSeats: 100,
        votePercent: 20.4,
        source: {
          name: "Wikipedia — 2025 Viennese state election",
          url: 'https://en.wikipedia.org/wiki/2025_Viennese_state_election',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élection régionale du Burgenland 2025",
        chamber: "Landtag du Burgenland",
        level: 'regional',
        date: '2025-01-19',
        seats: 9,
        totalSeats: 36,
        votePercent: 23.1,
        source: {
          name: "Wikipedia — 2025 Burgenland state election",
          url: 'https://en.wikipedia.org/wiki/2025_Burgenland_state_election',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élection régionale de Salzbourg 2023",
        chamber: "Landtag de Salzbourg",
        level: 'regional',
        date: '2023-04-23',
        seats: 10,
        totalSeats: 36,
        votePercent: 25.7,
        source: {
          name: "Wikipedia — 2023 Salzburg state election",
          url: 'https://en.wikipedia.org/wiki/2023_Salzburg_state_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : partenaire minoritaire du premier gouvernement ÖVP–FPÖ de Salzbourg, investi le 14 juin 2023 ; Marlene Svazek (FPÖ) est vice-gouverneure.",
          source: {
            name: "Wikipedia — 2023 Salzburg state election",
            url: 'https://en.wikipedia.org/wiki/2023_Salzburg_state_election',
            accessedOn: '2026-12-23',
            note: "Composition actuelle du gouvernement du Land vérifiée le 2026-12-23 sur Wikipedia, States of Austria (https://en.wikipedia.org/wiki/States_of_Austria).",
          },
        },
      },
      {
        label: "Élection régionale de Carinthie 2023",
        chamber: "Landtag de Carinthie",
        level: 'regional',
        date: '2023-03-05',
        seats: 9,
        totalSeats: 36,
        votePercent: 24.5,
        source: {
          name: "Wikipedia — 2023 Carinthian state election",
          url: 'https://en.wikipedia.org/wiki/2023_Carinthian_state_election',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élection régionale de Basse-Autriche 2023",
        chamber: "Landtag de Basse-Autriche",
        level: 'regional',
        date: '2023-01-29',
        seats: 14,
        totalSeats: 56,
        votePercent: 24.2,
        source: {
          name: "Wikipedia — 2023 Lower Austrian state election",
          url: 'https://en.wikipedia.org/wiki/2023_Lower_Austrian_state_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : partenaire de la coalition ÖVP–FPÖ élue par le Landtag le 23 mars 2023, sous la gouverneure Johanna Mikl-Leitner (ÖVP).",
          source: {
            name: "Wikipedia — 2023 Lower Austrian state election",
            url: 'https://en.wikipedia.org/wiki/2023_Lower_Austrian_state_election',
            accessedOn: '2026-12-23',
            note: "Composition actuelle du gouvernement du Land vérifiée le 2026-12-23 sur Wikipedia, States of Austria (https://en.wikipedia.org/wiki/States_of_Austria).",
          },
        },
      },
      {
        label: "Élection régionale du Tyrol 2022",
        chamber: "Landtag du Tyrol",
        level: 'regional',
        date: '2022-09-25',
        seats: 7,
        totalSeats: 36,
        votePercent: 18.8,
        source: {
          name: "Wikipedia — 2022 Tyrolean state election",
          url: 'https://en.wikipedia.org/wiki/2022_Tyrolean_state_election',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élection régionale de Haute-Autriche 2021",
        chamber: "Landtag de Haute-Autriche",
        level: 'regional',
        date: '2021-09-26',
        seats: 11,
        totalSeats: 56,
        votePercent: 19.8,
        source: {
          name: "Wikipedia — 2021 Upper Austrian state election",
          url: 'https://en.wikipedia.org/wiki/2021_Upper_Austrian_state_election',
          accessedOn: '2026-12-23',
        },
        government: {
          summary: "Au pouvoir : partenaire de la coalition ÖVP–FPÖ reconduite en octobre 2021 sous le gouverneur Thomas Stelzer (ÖVP), avec deux des neuf sièges du gouvernement du Land.",
          source: {
            name: "Wikipedia — 2021 Upper Austrian state election",
            url: 'https://en.wikipedia.org/wiki/2021_Upper_Austrian_state_election',
            accessedOn: '2026-12-23',
            note: "Composition actuelle du gouvernement du Land vérifiée le 2026-12-23 sur Wikipedia, States of Austria (https://en.wikipedia.org/wiki/States_of_Austria).",
          },
        },
      },
    ],
    europeanRepresentation: {
      meps: 6,
      totalCountryMeps: 20,
      europeanGroup: "Patriotes pour l'Europe (PfE)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
      },
    },
    localImplantation: {
      summary:
        "Dirige la Styrie, où Mario Kunasek est gouverneur (Landeshauptmann) depuis le 18 décembre 2024, le premier issu du FPÖ dans ce Land. Le parti gouverne aussi, comme partenaire minoritaire de l'ÖVP, en Haute-Autriche, en Basse-Autriche, à Salzbourg et dans le Vorarlberg. Il compte 110 des 440 sièges des Landtage.",
      source: {
        name: "Wikipedia — Freedom Party of Austria",
        url: "https://en.wikipedia.org/wiki/Freedom_Party_of_Austria",
        accessedOn: '2026-12-25',
      },
      moreSources: [
        {
          name: "Wikipedia — 2024 Styrian state election",
          url: "https://en.wikipedia.org/wiki/2024_Styrian_state_election",
          accessedOn: '2026-12-25',
        },
      ],
    },
    founded: 1956,
    description:
      'Fondé en 1956, en partie par d\'anciens membres du parti nazi et du VdU. Dirigé par Herbert Kickl depuis 2021.',
    descriptionSources: [
      {
        name: "Wikipedia — Freedom Party of Austria",
        url: "https://en.wikipedia.org/wiki/Freedom_Party_of_Austria",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'vox',
    name: 'Vox',
    countryCode: 'ES',
    positioning: 'National-conservateur, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "52 députés sur 350 au Congreso de los Diputados depuis les élections générales anticipées du 29 novembre 2026 (16,1 %, +19 sièges), troisième force du pays derrière le PP et le PSOE. Le PP (134 sièges avec l'UPN) et Vox détiennent ensemble la majorité absolue. Les nouvelles Cortes siègent depuis le 23 décembre 2026. La veille, Santiago Abascal a garanti les voix de Vox pour l'investiture d'Alberto Núñez Feijóo (PP), même si les deux partis n'ont pas conclu d'accord programmatique avant les consultations du roi, prévues les 28 et 29 décembre ; l'entrée de Vox au gouvernement n'est pas tranchée. Le parti reste dans l'opposition tant que le nouveau gouvernement n'est pas formé.",
    electoralStatusSource: {
      name: "Diari Més — Abascal garantiza la investidura de Feijóo aunque no haya acuerdo antes de la ronda de Felipe VI",
      url: "https://www.diarimes.com/es/actualidad/espana/261222/abascal-garantiza-investidura-feijoo-haya-acuerdo-ronda-felipe-vi_248092.html",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — 2026 Spanish general election",
        url: "https://en.wikipedia.org/wiki/2026_Spanish_general_election",
        accessedOn: '2026-12-25',
      },
    ],
    officialWebsite: 'https://www.voxespana.es',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/vox_es' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Vox » (Espagne)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'remigration',
      source: {
        name: "Euronews — Vox propone deportar de manera masiva a millones de inmigrantes",
        url: 'https://es.euronews.com/my-europe/2025/07/08/vox-propone-de-manera-abierta-deportar-de-manera-masiva-a-millones-de-inmigrantes',
        accessedOn: '2026-10-05',
        note: "Le 8 juillet 2025, les députés Rocío de Meer et Samuel Vázquez ont présenté en conférence de presse du parti un projet de « remigración » visant « plus de sept millions » de personnes, descendants nés en Espagne compris. Santiago Abascal a ensuite contesté ce chiffre et restreint la proposition aux personnes en situation irrégulière, aux délinquants et à ceux qui « veulent imposer une religion étrangère ». Tag appliqué selon la règle de la méthodologie (terme employé par le parti ou ses dirigeants), le désaveu partiel du président du parti étant mentionné ici.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "EFE (Infobae) — Guardiola: en este momento no hay propuesta para incluir la prioridad nacional en vivienda",
        url: 'https://www.infobae.com/espana/agencias/2026/12/23/guardiola-en-este-momento-no-hay-propuesta-para-incluir-la-prioridad-nacional-en-vivienda/',
        accessedOn: '2026-12-23',
        note: "Aucun texte adopté. Au niveau régional, Vox est entré en 2026 dans les gouvernements d'Estrémadure (vice-présidence d'Óscar Fernández Calle), d'Aragon (gouvernement Azcón II, formé le 4 mai 2026 : https://en.wikipedia.org/wiki/Second_government_of_Jorge_Azc%C3%B3n) et de Castille-et-León (accord de coalition du 3 juin 2026 : https://www.elespanol.com/castilla-y-leon/region/20260603/pp-vox-cierran-fin-acuerdo-gobierno-castilla-leon/1003744271498_0.html). Ces accords prévoient une « prioridad nacional » (accès au logement social et aux aides selon l'ancienneté de résidence), mais le 23 décembre 2026 la présidente d'Estrémadure, María Guardiola, indiquait qu'il n'existait encore aucune proposition commune pour l'inscrire dans la loi sur le logement ; aucun texte l'appliquant n'a été trouvé en Aragon ni en Castille-et-León (recherche du 23 décembre 2026). Aucune mesure migratoire adoptée n'a été identifiée pour ses précédents gouvernements régionaux, qu'il a quittés en juillet 2024. Au niveau national, ses 48 propositions de loi déposées au Congreso depuis 2023 ont été rejetées ou sont devenues caduques, dont une réforme de la nationalité (rejetée le 15 octobre 2024) et une modification de la loi sur les étrangers (rejetée le 16 septembre 2025) ; en avril 2026, il a déposé une motion « Prioridad nacional », texte non contraignant (registre du Congreso consulté le 20 octobre 2026 : https://www.congreso.es/es/opendata/iniciativas). Après les élections du 29 novembre 2026, Vox a annoncé qu'il voterait l'investiture d'Alberto Núñez Feijóo et déciderait en janvier 2027 s'il entre au gouvernement (EFE, 22 décembre 2026 : https://www.infobae.com/espana/agencias/2026/12/22/feijoo-sera-investido-con-el-apoyo-de-vox-que-mantiene-la-incognita-sobre-la-coalicion/).",
      },
    },
    electoralHistory: [
      {
        label: "Élections générales 2026",
        chamber: 'Congreso de los Diputados',
        level: 'national',
        date: '2026-11-29',
        seats: 52,
        totalSeats: 350,
        votePercent: 16.1,
        source: {
          name: "Wikipedia — 2026 Spanish general election",
          url: "https://en.wikipedia.org/wiki/2026_Spanish_general_election",
          accessedOn: '2026-12-15',
          note: "Élections anticipées. Gain de 19 sièges ; résultats provisoires (99,99 % des bureaux dépouillés).",
        },
      },
      {
        label: 'Élections générales 2023',
        chamber: 'Congreso de los Diputados',
        level: 'national',
        date: '2023-07-23',
        seats: 33,
        totalSeats: 350,
        votePercent: 12.4,
        source: {
          name: "Wikipedia — 2023 Spanish general election",
          url: 'https://en.wikipedia.org/wiki/2023_Spanish_general_election',
          accessedOn: '2026-09-15',
        },
      },
      {
        label: 'Élections générales de novembre 2019',
        chamber: 'Congreso de los Diputados',
        level: 'national',
        date: '2019-11-10',
        seats: 52,
        totalSeats: 350,
        votePercent: 15.1,
        source: {
          name: "Wikipedia — November 2019 Spanish general election",
          url: 'https://en.wikipedia.org/wiki/November_2019_Spanish_general_election',
          accessedOn: '2026-09-15',
          note: "Gain de 28 sièges par rapport au scrutin d’avril de la même année.",
        },
      },
      {
        label: 'Élections régionales d\'Andalousie 2026',
        chamber: 'Parlamento de Andalucía',
        level: 'regional',
        date: '2026-05-17',
        seats: 15,
        totalSeats: 109,
        votePercent: 13.8,
        source: {
          name: 'Wikipedia — 2026 Andalusian regional election',
          url: 'https://en.wikipedia.org/wiki/2026_Andalusian_regional_election',
          accessedOn: '2026-12-25',
          note: "Le PP perd sa majorité absolue mais conserve la présidence de la région (Juanma Moreno).",
        },
        government: {
          summary: "Au pouvoir : partenaire minoritaire de la coalition PP–Vox du président Juanma Moreno (PP), en fonction depuis le 9 juillet 2026.",
          source: {
            name: "Wikipedia — Third government of Juanma Moreno",
            url: "https://en.wikipedia.org/wiki/Third_government_of_Juanma_Moreno",
            accessedOn: '2026-12-25',
          },
        },
      },
      {
        label: 'Élections régionales de Castille-et-León 2026',
        chamber: 'Cortes de Castilla y León',
        level: 'regional',
        date: '2026-03-15',
        seats: 14,
        totalSeats: 82,
        votePercent: 18.89,
        source: {
          name: 'Wikipedia — 2026 Castilian-Leonese regional election',
          url: 'https://en.wikipedia.org/wiki/2026_Castilian-Leonese_regional_election',
          accessedOn: '2026-12-25',
        },
        government: {
          summary: "Au pouvoir : partenaire minoritaire de la coalition PP–Vox du président Alfonso Fernández Mañueco (PP), en fonction depuis le 15 juin 2026.",
          source: {
            name: "Wikipedia — Third government of Alfonso Fernández Mañueco",
            url: "https://en.wikipedia.org/wiki/Third_government_of_Alfonso_Fern%C3%A1ndez_Ma%C3%B1ueco",
            accessedOn: '2026-12-25',
          },
        },
      },
      {
        label: 'Élections régionales d\'Aragon 2026',
        chamber: 'Cortes de Aragón',
        level: 'regional',
        date: '2026-02-08',
        seats: 14,
        totalSeats: 67,
        votePercent: 17.85,
        source: {
          name: 'Wikipedia — 2026 Aragonese regional election',
          url: 'https://en.wikipedia.org/wiki/2026_Aragonese_regional_election',
          accessedOn: '2026-12-25',
        },
        government: {
          summary: "Au pouvoir : partenaire minoritaire de la coalition PP–Vox du président Jorge Azcón (PP), en fonction depuis le 4 mai 2026.",
          source: {
            name: "Wikipedia — Second government of Jorge Azcón",
            url: "https://en.wikipedia.org/wiki/Second_government_of_Jorge_Azc%C3%B3n",
            accessedOn: '2026-12-25',
          },
        },
      },
      {
        label: 'Élections régionales d\'Estrémadure 2025',
        chamber: 'Asamblea de Extremadura',
        level: 'regional',
        date: '2025-12-21',
        seats: 11,
        totalSeats: 65,
        votePercent: 16.9,
        source: {
          name: 'Wikipedia — 2025 Extremaduran regional election',
          url: 'https://en.wikipedia.org/wiki/2025_Extremaduran_regional_election',
          accessedOn: '2026-12-25',
          note: "Gain de 6 sièges, ouvrant la série de scrutins régionaux qui ont marqué le début de l'année 2026 en Espagne.",
        },
        government: {
          summary: "Au pouvoir : partenaire minoritaire de la coalition PP–Vox de la présidente María Guardiola (PP), en fonction depuis le 30 avril 2026.",
          source: {
            name: "Wikipedia — Second government of María Guardiola",
            url: "https://en.wikipedia.org/wiki/Second_government_of_Mar%C3%ADa_Guardiola",
            accessedOn: '2026-12-25',
          },
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 6,
        totalSeats: 61,
        votePercent: 9.63,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Espagne",
          url: 'https://results.elections.europa.eu/en/national-results/spain/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 6,
      totalCountryMeps: 61,
      europeanGroup: "Patriotes pour l'Europe (PfE)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
      },
    },
    localImplantation: {
      summary:
        "Sans présidence régionale propre. Entré pour la première fois dans un gouvernement régional en Castille-et-León en 2022, Vox détenait quatre vice-présidences et onze postes ministériels (« consejerías ») dans des gouvernements de coalition avec le PP quand il les a tous quittés le 11 juillet 2024, après l'accord du PP sur la répartition des mineurs étrangers non accompagnés. Il gouverne de nouveau quatre régions avec le PP depuis 2026 : Estrémadure, Aragon, Castille-et-León et Andalousie.",
      source: {
        name: "El Debate — Vox pierde cuatro vicepresidencias, once consejerías e influencia sobre 11,5 millones de españoles",
        url: 'https://www.eldebate.com/espana/20240711/vox-pierde-cuatro-vicepresidencias-once-consejerias-abandonar-gobiernos-pp_212495.html',
        accessedOn: '2026-12-23',
        note: "Gouvernements régionaux formés en 2026 : sources citées avec chaque résultat régional.",
      },
    },
    founded: 2013,
    description:
      "Fondé le 17 décembre 2013 par des dissidents du Parti populaire (PP). L'un d'eux, Santiago Abascal, préside le parti depuis le 20 septembre 2014 ; le premier président, en mars 2014, était Alejo Vidal-Quadras.",
    descriptionSources: [
      {
        name: "Wikipedia — Vox (political party)",
        url: "https://en.wikipedia.org/wiki/Vox_(political_party)",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'se-acabo-la-fiesta',
    name: 'Se Acabó La Fiesta (SALF)',
    countryCode: 'ES',
    positioning: 'National-populiste, droite radicale',
    electoralStatus: 'extra-parlementaire',
    electoralStatusDetail:
      "Créé en 2024 par la personnalité des réseaux sociaux Luis « Alvise » Pérez comme simple groupement électoral pour les européennes de juin 2024, où il obtient 3 sièges. Formellement enregistré comme parti politique le 31 janvier 2025 puis officiellement lancé comme force nationale le 12 octobre 2025. À sa première participation à des élections générales, le 29 novembre 2026, il obtient 1,64 % des voix et aucun siège : il ne siège donc pas au Congreso de los Diputados.",
    electoralStatusSource: {
      name: "Wikipedia — 2026 Spanish general election",
      url: "https://en.wikipedia.org/wiki/2026_Spanish_general_election",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — Se Acabó La Fiesta",
        url: "https://en.wikipedia.org/wiki/Se_Acab%C3%B3_La_Fiesta",
        accessedOn: '2026-12-25',
      },
      {
        name: "France 24 — Spanish social media star launches new far-right party",
        url: "https://www.france24.com/en/live-news/20251012-spanish-social-media-star-launches-new-far-right-party",
        accessedOn: '2026-09-09',
      },
    ],
    officialWebsite: 'https://www.seacabolafiesta.com',
    socialAccounts: [
    ],
    classificationSource: {
      name: 'Wikipedia / presse espagnole',
      url: 'https://en.wikipedia.org/wiki/Se_Acab%C3%B3_La_Fiesta',
      accessedOn: '2026-10-20',
      note: "Décrit comme un parti de droite à extrême droite ; idéologie : nationalisme espagnol, populisme de droite, euroscepticisme. Le parti se présente comme anti-corruption et anti-establishment. Absent de The PopuList 4.0.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'Euronews — Alvise Pérez, the Spanish outsider',
        url: 'https://www.euronews.com/2024/05/29/alvise-perez-the-spanish-outsider-wanting-to-capture-discontent-in-the-european-elections',
        unverified: "la source citée (Euronews, 29 mai 2024) ne mentionne pas le plan d'expulsion attribué au parti",
        note: "Position migratoire à documenter.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Congreso de los Diputados — données ouvertes, propositions de loi de la XVe législature",
        url: "https://www.congreso.es/es/opendata/iniciativas",
        accessedOn: '2026-10-20',
        note: "Parti sans député au Congreso : aucune proposition de loi à son nom dans le registre de la législature ouverte en 2023.",
      },
    },
    electoralHistory: [
      {
        label: "Élections générales 2026",
        chamber: 'Congreso de los Diputados',
        level: 'national',
        date: '2026-11-29',
        seats: 0,
        totalSeats: 350,
        votePercent: 1.64,
        source: {
          name: "Wikipedia — 2026 Spanish general election",
          url: "https://en.wikipedia.org/wiki/2026_Spanish_general_election",
          accessedOn: '2026-12-15',
          note: "Première participation du parti à des élections générales ; résultats provisoires (99,99 % des bureaux dépouillés).",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen (liste espagnole)',
        level: 'european',
        date: '2024-06-09',
        seats: 3,
        totalSeats: 61,
        votePercent: 4.6,
        source: {
          name: 'Wikipedia — 2024 European Parliament election in Spain',
          url: 'https://en.wikipedia.org/wiki/2024_European_Parliament_election_in_Spain',
          accessedOn: '2026-09-09',
          note: "Groupement électoral créé quelques semaines avant le scrutin, sixième force du pays.",
        },
      },
    ],
    europeanRepresentation: {
      meps: 1,
      totalCountryMeps: 61,
      europeanGroup: "Non-inscrits",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Trois élus en 2024 ; Nora Junco et Diego Solier ont quitté le parti en 2025 et siègent au groupe des Conservateurs et réformistes européens (ECR).",
      },
    },
    founded: 2024,
    description:
      "Fondé en 2024 par Luis « Alvise » Pérez, personnalité des réseaux sociaux, d'abord comme simple liste électorale pour les européennes avant de se structurer en parti politique national en 2025.",
    descriptionSources: [
      {
        name: "Wikipedia — Se Acabó La Fiesta",
        url: "https://en.wikipedia.org/wiki/Se_Acab%C3%B3_La_Fiesta",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'fidesz',
    name: 'Fidesz – Magyar Polgári Szövetség',
    countryCode: 'HU',
    positioning: 'National-conservateur, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Dans l'opposition depuis sa défaite aux élections législatives du 12 avril 2026 : après 16 ans au pouvoir et quatre victoires consécutives à la majorité des deux tiers, l'alliance Fidesz-KDNP de Viktor Orbán est tombée à 52 sièges sur 199 (38,61 % des voix de liste), face au parti Tisza de Péter Magyar, qui en a obtenu 141 (53,18 %), soit à son tour une majorité des deux tiers, suffisante pour réviser la Constitution. Participation : 78,99 %, la plus forte depuis la transition démocratique de 1990. Le gouvernement Magyar est en fonction depuis le 13 mai 2026. Viktor Orbán préside toujours le parti mais ne siège pas au Parlement, où le groupe est dirigé par János Bóka.",
    electoralStatusSource: {
      name: "Wikipedia — Magyar government",
      url: "https://en.wikipedia.org/wiki/Magyar_government",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — Fidesz",
        url: "https://en.wikipedia.org/wiki/Fidesz",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — 2026 Hungarian parliamentary election",
        url: "https://en.wikipedia.org/wiki/2026_Hungarian_parliamentary_election",
        accessedOn: '2026-10-21',
      },
    ],
    currentSeats: [
      {
        chamber: "Országgyűlés (Assemblée nationale)",
        seats: 52,
        totalSeats: 199,
        source: {
          name: "Wikipedia — National Assembly (Hungary)",
          url: "https://en.wikipedia.org/wiki/National_Assembly_(Hungary)",
          accessedOn: '2026-12-25',
          note: "Groupe commun Fidesz-KDNP.",
        },
      },
    ],
    officialWebsite: 'https://fidesz.hu',
    socialAccounts: [
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Fidesz » (Hongrie)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste depuis 2002 et d'extrême droite depuis 2010. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'HVG',
        url: 'https://hvg.hu/itthon/20260110_a-biztos-valasztas-ez-lett-orbanek-valasztasi-jelszava-eloben-a-fidesz-jeloltbemutato-kongresszusarol',
        unverified: "lien mort le 2026-10-20",
        note: "Position migratoire à documenter par une source accessible.",
      },
    },
    actionStatus: {
      tag: 'mesures_concretes',
      source: {
        name: 'mfor.hu',
        url: 'https://mfor.hu/cikkek/kozelet/dontott-a-kormany-a-hetfon-lejaro-migracios-valsaghelyzetrol.html',
        accessedOn: '2026-10-20',
        note: "L'état de crise lié à l'immigration de masse instauré sous les gouvernements Orbán reste en vigueur : le gouvernement Tisza l'a prolongé jusqu'au 31 décembre 2026 (mfor.hu, 5 septembre 2026).",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2026',
        chamber: 'Országgyűlés (Assemblée nationale)',
        level: 'national',
        date: '2026-04-12',
        seats: 52,
        totalSeats: 199,
        votePercent: 38.61,
        source: {
          name: "Wikipedia — 2026 Hungarian parliamentary election",
          url: "https://en.wikipedia.org/wiki/2026_Hungarian_parliamentary_election",
          accessedOn: '2026-12-25',
          note: "Liste commune Fidesz–KDNP. Recul de 135 à 52 sièges et de 54,13 % à 38,61 % des voix par rapport à 2022.",
        },
      },
      {
        label: 'Élections législatives 2022',
        chamber: 'Országgyűlés (Assemblée nationale)',
        level: 'national',
        date: '2022-04-03',
        seats: 135,
        totalSeats: 199,
        votePercent: 54.13,
        source: {
          name: "Wikipedia — 2022 Hungarian parliamentary election",
          url: 'https://en.wikipedia.org/wiki/2022_Hungarian_parliamentary_election',
          accessedOn: '2026-09-15',
          note: "Part de voix la plus élevée obtenue par un parti hongrois depuis 1989.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 11,
        totalSeats: 21,
        votePercent: 44.82,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Hongrie",
          url: 'https://results.elections.europa.eu/en/national-results/hungary/2024-2029/',
          accessedOn: '2026-12-23',
          note: "Liste commune Fidesz–KDNP.",
        },
      },
      {
        label: "Élections locales 2024 (assemblées départementales)",
        chamber: "Assemblées départementales et Assemblée générale de Budapest",
        level: 'regional',
        date: '2024-06-09',
        seats: 237,
        totalSeats: 416,
        votePercent: undefined,
        source: {
          name: "Wikipedia — 2024 Hungarian local elections",
          url: 'https://en.wikipedia.org/wiki/2024_Hungarian_local_elections',
          accessedOn: '2026-12-23',
          note: "Liste commune Fidesz–KDNP. Total des 19 assemblées départementales et de l'Assemblée générale de Budapest (10 sièges sur 33 à Budapest). Majorité absolue dans 17 des 19 assemblées départementales (Fejér : 11 sièges sur 22 ; Pest : 21 sur 46), d'après le tableau de répartition par département. La source ne donne pas de pourcentage national.",
        },
      },
    ],
    europeanRepresentation: {
      meps: 10,
      totalCountryMeps: 21,
      europeanGroup: "Patriotes pour l'Europe (PfE)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Liste commune Fidesz-KDNP : onze élus en 2024, dont un siège aujourd'hui vacant.",
      },
    },
    localImplantation: {
      summary:
        "Aux élections locales du 9 juin 2024, la liste commune Fidesz–KDNP arrive en tête dans les 19 assemblées départementales et à Budapest (28,69 % des voix, 10 sièges sur 33). La mairie de Budapest reste à Gergely Karácsony, soutenu par une partie de l'opposition et réélu avec 47,53 % des voix, contre 47,49 % pour Dávid Vitézy.",
      source: {
        name: "Wikipedia — 2024 Hungarian local elections",
        url: "https://en.wikipedia.org/wiki/2024_Hungarian_local_elections",
        accessedOn: '2026-12-25',
      },
    },
    founded: 1988,
    description:
      "Fondé en 1988 comme mouvement libéral anticommuniste, réorienté vers le national-conservatisme sous la direction de Viktor Orbán à partir des années 1990. Viktor Orbán a été Premier ministre de 1998 à 2002, puis de 2010 à 2026.",
    descriptionSources: [
      {
        name: "Wikipedia — Fidesz",
        url: "https://en.wikipedia.org/wiki/Fidesz",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Viktor Orbán",
        url: "https://en.wikipedia.org/wiki/Viktor_Orb%C3%A1n",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'mi-hazank',
    name: 'Mi Hazánk Mozgalom (Notre Patrie)',
    countryCode: 'HU',
    positioning: 'Extrême droite, ultranationaliste',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Six sièges à l'Országgyűlés, autant qu'en 2022, et un score stable entre les élections de 2022 et celles d'avril 2026 (5,6 à 5,9 % des voix selon le mode de scrutin). Troisième force parlementaire depuis 2026, loin derrière Tisza (141 sièges) et l'alliance Fidesz-KDNP (52 sièges), sans participation gouvernementale.",
    electoralStatusSource: {
      name: "Wikipedia — 2026 Hungarian parliamentary election",
      url: "https://en.wikipedia.org/wiki/2026_Hungarian_parliamentary_election",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — Our Homeland Movement",
        url: "https://en.wikipedia.org/wiki/Our_Homeland_Movement",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Országgyűlés (Assemblée nationale)",
        seats: 6,
        totalSeats: 199,
        source: {
          name: "Wikipedia — National Assembly (Hungary)",
          url: "https://en.wikipedia.org/wiki/National_Assembly_(Hungary)",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://mihazank.hu',
    socialAccounts: [
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Mi Hazánk Mozgalom » (Hongrie)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé d'extrême droite ; non codé populiste. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'Budapest Times — Migration clash erupts over EU pact in parliament',
        url: 'https://www.budapesttimes.hu/hungary/migration-clash-erupts-over-eu-pact-in-parliament/',
        accessedOn: '2026-10-20',
        note: "Son président László Toroczkai a attaqué au Parlement la politique migratoire du gouvernement Tisza (Budapest Times, 31 mai 2026). Le programme migratoire du parti reste à documenter.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Országgyűlés — recherche dans les documents parlementaires (irományok)",
        url: "https://www.parlament.hu/web/guest/iromanyok-egyszerusitett-lekerdezese",
        unverified: "registre de l'Országgyűlés non exploitable (recherche par formulaire) le 2026-10-20",
        note: "Parti d'opposition sans participation gouvernementale. Statut à vérifier : le registre de l'Országgyűlés, qui ne s'interroge que par formulaire, n'a pas pu être exploité le 20 octobre 2026.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2026',
        chamber: 'Országgyűlés (Assemblée nationale)',
        level: 'national',
        date: '2026-04-12',
        seats: 6,
        totalSeats: 199,
        votePercent: 5.63,
        source: {
          name: 'Wikipedia — 2026 Hungarian parliamentary election',
          url: 'https://en.wikipedia.org/wiki/2026_Hungarian_parliamentary_election',
          accessedOn: '2026-09-10',
        },
      },
      {
        label: 'Élections législatives 2022',
        chamber: 'Országgyűlés (Assemblée nationale)',
        level: 'national',
        date: '2022-04-03',
        seats: 6,
        totalSeats: 199,
        votePercent: 5.88,
        source: {
          name: 'Wikipedia — 2022 Hungarian parliamentary election',
          url: 'https://en.wikipedia.org/wiki/2022_Hungarian_parliamentary_election',
          accessedOn: '2026-10-21',
          note: 'Première entrée au Parlement : 6 sièges et 5,88 % des voix de liste, troisième force derrière le Fidesz-KDNP et l\'alliance d\'opposition.',
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 1,
        totalSeats: 21,
        votePercent: 6.71,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Hongrie",
          url: 'https://results.elections.europa.eu/en/national-results/hungary/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élections locales 2024 (assemblées départementales)",
        chamber: "Assemblées départementales et Assemblée générale de Budapest",
        level: 'regional',
        date: '2024-06-09',
        seats: 62,
        totalSeats: 416,
        votePercent: undefined,
        source: {
          name: "Wikipedia — 2024 Hungarian local elections",
          url: 'https://en.wikipedia.org/wiki/2024_Hungarian_local_elections',
          accessedOn: '2026-12-23',
          note: "Total des 19 assemblées départementales et de l'Assemblée générale de Budapest. La source ne donne pas de pourcentage national.",
        },
      },
    ],
    europeanRepresentation: {
      meps: 1,
      totalCountryMeps: 21,
      europeanGroup: "Europe des nations souveraines (ESN)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Zsuzsanna Borvendég, première élue du parti au Parlement européen.",
      },
    },
    founded: 2018,
    description:
      "Fondé en 2018 par László Toroczkai, alors maire d'Ásotthalom et ancien vice-président du Jobbik, avec d'autres dissidents de ce parti, qu'ils jugeaient devenu trop modéré. En mai 2019, il a annoncé la création de la Légion nationale, un groupe en uniforme comparable à la Garde hongroise (Magyar Gárda), branche paramilitaire du Jobbik interdite en 2009.",
    descriptionSources: [
      {
        name: "Wikipedia — Our Homeland Movement",
        url: "https://en.wikipedia.org/wiki/Our_Homeland_Movement",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'perussuomalaiset',
    name: 'Perussuomalaiset (Finns Party / PS)',
    countryCode: 'FI',
    positioning: 'National-conservateur, droite radicale',
    electoralStatus: 'pouvoir',
    electoralStatusDetail:
      "Membre de la coalition gouvernementale du Premier ministre Petteri Orpo depuis 2023. La présidente du parti, Riikka Purra, est vice-Première ministre et ministre des Finances. 45 sièges sur 200 à l'Eduskunta, contre 46 élus en avril 2023.",
    electoralStatusSource: {
      name: "Wikipedia — Orpo Cabinet",
      url: "https://en.wikipedia.org/wiki/Orpo_Cabinet",
      accessedOn: '2026-12-25',
    },
    currentSeats: [
      {
        chamber: "Eduskunta",
        seats: 45,
        totalSeats: 200,
        source: {
          name: "Wikipédia — Eduskunta",
          url: "https://fi.wikipedia.org/wiki/Eduskunta",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://www.perussuomalaiset.fi',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/persut' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Suomen Maaseudun Puolue | Perussuomalaiset » (Finlande)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite (cas limite avant 2017). Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'Perussuomalaiset.fi',
        url: 'https://www.perussuomalaiset.fi/maahanmuuttopolitiikka/',
        accessedOn: '2026-10-20',
        note: "Le parti revendique le passage d'une politique migratoire « naïve » à une ligne « restrictive » : durcissement des conditions du regroupement familial, frais de scolarité complets pour les étudiants hors UE/EEE, éloignement plus efficace des personnes sans droit au séjour.",
      },
    },
    actionStatus: {
      tag: 'mesures_concretes',
      source: {
        name: 'Migri — Information on Finnish citizenship',
        url: 'https://migri.fi/en/information-on-finnish-citizenship',
        accessedOn: '2026-12-15',
        note: "Loi sur la nationalité modifiée pendant la participation du parti au gouvernement Orpo : depuis le 1er octobre 2024, la durée de résidence requise est de huit ans en règle générale (cinq ans notamment pour les demandeurs justifiant des compétences linguistiques requises). Étape suivante, en vigueur le 1er janvier 2027 : une exigence de connaissances civiques, attestée notamment par un test de citoyenneté, pour les demandes déposées à partir du 1er mars 2027.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2023',
        chamber: 'Eduskunta',
        level: 'national',
        date: '2023-04-02',
        seats: 46,
        totalSeats: 200,
        votePercent: 20.1,
        source: {
          name: 'Ministère de la Justice finlandais — vaalit.fi',
          url: 'https://tulospalvelu.vaalit.fi/EKV-2023/',
          accessedOn: '2026-09-09',
        },
      },
      {
        label: 'Élections législatives 2019',
        chamber: 'Eduskunta',
        level: 'national',
        date: '2019-04-14',
        seats: 39,
        totalSeats: 200,
        votePercent: 17.48,
        source: {
          name: "Wikipedia — 2019 Finnish parliamentary election",
          url: 'https://en.wikipedia.org/wiki/2019_Finnish_parliamentary_election',
          accessedOn: '2026-09-15',
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 1,
        totalSeats: 15,
        votePercent: 7.6,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Finlande",
          url: 'https://results.elections.europa.eu/en/national-results/finland/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élections des comtés 2025",
        chamber: "Conseils des comtés de services de bien-être (21 conseils)",
        level: 'regional',
        date: '2025-04-13',
        seats: 106,
        totalSeats: 1379,
        votePercent: 7.8,
        source: {
          name: "Wikipedia — 2025 Finnish county elections",
          url: 'https://en.wikipedia.org/wiki/2025_Finnish_county_elections',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 1,
      totalCountryMeps: 15,
      europeanGroup: "Conservateurs et réformistes européens (ECR)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
      },
    },
    localImplantation: {
      summary:
        "Aux élections municipales du 13 avril 2025, le parti obtient 7,6 % des voix et 651 des 8 586 sièges de conseillers municipaux, 700 de moins qu'en 2021.",
      localCouncillors: 651,
      source: {
        name: "Wikipedia — 2025 Finnish municipal elections",
        url: "https://en.wikipedia.org/wiki/2025_Finnish_municipal_elections",
        accessedOn: '2026-12-25',
      },
    },
    founded: 1995,
    description:
      "Fondé en 1995 dans la continuité du Parti rural finlandais. Dirigé par Riikka Purra depuis 2021.",
    descriptionSources: [
      {
        name: "Wikipedia — Finns Party",
        url: "https://en.wikipedia.org/wiki/Finns_Party",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'vlaams-belang',
    name: 'Vlaams Belang',
    countryCode: 'BE',
    positioning: 'National-populiste, droite radicale, indépendantiste flamand',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Deuxième parti de Belgique en sièges à la Chambre, dans l'opposition au niveau fédéral, où tous les autres partis refusent de former une coalition avec lui (« cordon sanitaire »). Le gouvernement de Bart De Wever (N-VA, MR, Les Engagés, Vooruit et CD&V), en fonction depuis le 3 février 2025, a démissionné le 12 décembre 2026 après l'échec de ses négociations budgétaires et expédie les affaires courantes ; le Premier ministre démissionnaire a évoqué, parmi d'autres pistes, des élections anticipées. La revue belge Samenleving & Politiek attribue au Vlaams Belang une influence indirecte sur les politiques migratoires des gouvernements successifs.",
    electoralStatusSource: {
      name: "Wikipedia — De Wever government",
      url: "https://en.wikipedia.org/wiki/De_Wever_government",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "RTBF — Démission du gouvernement, affaires courantes, déclarations : le récit d'une longue journée",
        url: "https://www.rtbf.be/article/bart-de-wever-se-rend-au-palais-a-13h-la-chute-du-gouvernement-federal-11829166",
        accessedOn: '2026-12-25',
      },
      {
        name: "Bruxelles Today — Chute de l'Arizona : Bart De Wever ouvre la voie à des élections anticipées",
        url: "https://www.bruxellestoday.be/politique/de-wever-piste-election-sortie-crise.html",
        accessedOn: '2026-12-25',
      },
      {
        name: "Samenleving & Politiek — Naar een nieuw normaal over migratie, onder invloed van Vlaams Belang",
        url: "https://www.sampol.be/2024/06/naar-een-nieuw-normaal-over-migratie-onder-invloed-van-vlaams-belang",
        accessedOn: '2026-09-07',
      },
    ],
    currentSeats: [
      {
        chamber: "Chambre des représentants",
        seats: 20,
        totalSeats: 150,
        source: {
          name: "Chambre des représentants de Belgique — liste des députés",
          url: "https://www.dekamer.be/kvvcr/showpage.cfm?section=/depute&language=nl&cfm=/site/wwwcfm/depute/cvlist54.cfm",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://www.vlaamsbelang.org',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/vlbelang' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Vlaams Belang » (Belgique)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'remigration',
      source: {
        name: "Wikipedia — Vlaams Belang",
        url: 'https://en.wikipedia.org/wiki/Vlaams_Belang',
        accessedOn: '2026-10-05',
        note: "Le parti a réclamé en 2021 la création d'une « Agence pour la remigration ». Usage explicite du terme par le parti — critère central de la méthodologie de ce site. Son programme courant met l'accent sur une « stratégie de retour massive » des personnes en situation irrégulière.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Vlaams Belang",
        url: 'https://www.vlaamsbelang.org/nieuws/vlaams-belang-lanceert-resolutie-voor-een-massale-terugkeerstrategie-van-illegale-migranten',
        unverified: "site du parti et registre de la Chambre inaccessibles le 2026-10-20",
        note: "Le parti est tenu à l'écart des coalitions par le « cordon sanitaire ». La résolution pour une stratégie de retour, déposée au Parlement européen et citée jusqu'ici, n'a pas pu être revérifiée.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections fédérales 2024',
        chamber: 'Chambre des représentants',
        level: 'national',
        date: '2024-06-09',
        seats: 20,
        totalSeats: 150,
        votePercent: 13.77,
        source: {
          name: "Wikipedia — 2024 Belgian federal election",
          url: 'https://en.wikipedia.org/wiki/2024_Belgian_federal_election',
          accessedOn: '2026-09-15',
        },
      },
      {
        label: 'Élections fédérales 2019',
        chamber: 'Chambre des représentants',
        level: 'national',
        date: '2019-05-26',
        seats: 18,
        totalSeats: 150,
        votePercent: 11.95,
        source: {
          name: "Wikipedia — 2019 Belgian federal election",
          url: 'https://en.wikipedia.org/wiki/2019_Belgian_federal_election',
          accessedOn: '2026-09-15',
          note: "Gain de 15 sièges par rapport à 2014, avec 19,05% des voix côté flamand.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 3,
        totalSeats: 22,
        votePercent: 14.5,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Belgique",
          url: 'https://results.elections.europa.eu/en/national-results/belgium/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élection du Parlement flamand 2024",
        chamber: "Parlement flamand",
        level: 'regional',
        date: '2024-06-09',
        seats: 31,
        totalSeats: 124,
        votePercent: 22.66,
        source: {
          name: "Wikipedia — 2024 Belgian regional elections",
          url: 'https://en.wikipedia.org/wiki/2024_Belgian_regional_elections',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 3,
      totalCountryMeps: 22,
      europeanGroup: "Patriotes pour l'Europe (PfE)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
      },
    },
    localImplantation: {
      summary:
        "Aux élections locales du 13 octobre 2024, Guy D'haeseleer devient à Ninove le premier bourgmestre élu du Vlaams Belang, avec une majorité absolue au conseil communal. À Ranst, le parti entre dans une coalition communale, première rupture officielle du « cordon sanitaire ». Aux élections provinciales du même jour, il obtient 17,7 % des voix et 33 sièges, neuf de plus qu'en 2018.",
      source: {
        name: "Wikipedia — Vlaams Belang",
        url: "https://en.wikipedia.org/wiki/Vlaams_Belang",
        accessedOn: '2026-12-25',
      },
      moreSources: [
        {
          name: "Wikipedia — 2024 Belgian local elections",
          url: "https://en.wikipedia.org/wiki/2024_Belgian_local_elections",
          accessedOn: '2026-12-25',
        },
      ],
    },
    founded: 2004,
    description:
      "Fondé le 14 novembre 2004 pour succéder au Vlaams Blok. Ce parti s'est dissous le même jour, après que la Cour de cassation a confirmé la condamnation de trois associations qui lui étaient liées, pour infraction à la loi contre le racisme. Dirigé par Tom Van Grieken depuis 2014.",
    descriptionSources: [
      {
        name: "Wikipedia — Vlaams Blok",
        url: "https://en.wikipedia.org/wiki/Vlaams_Blok",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Vlaams Belang",
        url: "https://en.wikipedia.org/wiki/Vlaams_Belang",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'udc-svp',
    name: 'Union démocratique du centre (UDC / SVP)',
    countryCode: 'CH',
    positioning: 'National-conservateur, droite radicale',
    electoralStatus: 'pouvoir',
    electoralStatusDetail:
      "Premier parti de Suisse en sièges à l'Assemblée fédérale. Détient 2 des 7 sièges du Conseil fédéral (gouvernement collégial permanent réparti entre partis selon la « formule magique ») : Albert Rösti et Guy Parmelin, président de la Confédération en 2026, qui se retire à la fin de l'année. Le 9 décembre 2026, l'Assemblée fédérale a élu Marco Chiesa (UDC) pour lui succéder, au troisième tour, par 132 voix. Contrairement aux autres pays de ce site, la Suisse ne connaît pas d'alternance gouvernement/opposition classique : les grands partis siègent en permanence à l'exécutif.",
    electoralStatusSource: {
      name: "Parlement suisse — Marco Chiesa wird neuer Bundesrat",
      url: "https://www.parlament.ch/de/ratsbetrieb/wahlen/ersatzwahl-br-parmelin",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — Guy Parmelin",
        url: "https://en.wikipedia.org/wiki/Guy_Parmelin",
        accessedOn: '2026-12-25',
      },
      {
        name: "Conseil fédéral — admin.ch",
        url: "https://www.admin.ch/de/bundesrat-mitglieder",
        accessedOn: '2026-09-07',
      },
    ],
    currentSeats: [
      {
        chamber: "Conseil national",
        seats: 62,
        totalSeats: 200,
        source: {
          name: "Wikipédia — Nationalrat (Schweiz)",
          url: "https://de.wikipedia.org/wiki/Nationalrat_(Schweiz)",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://www.svp.ch',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/SVPch' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Schweizerische Volkspartei » (Suisse)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: "UDC/SVP — Parteiprogramm 2023 bis 2027, chapitre « Ausländerpolitik »",
        url: 'https://www.svp.ch/wp-content/uploads/230523_Parteiprogramm.pdf',
        accessedOn: '2026-10-20',
        note: "Le programme demande l'application conséquente de l'article constitutionnel issu de l'initiative contre l'immigration de masse, pour que la Suisse décide elle-même qui peut immigrer et en quel nombre, et juge démesurée l'arrivée de 1,5 million d'immigrés en vingt ans. Le terme « Remigration » n'y figure pas.",
      },
    },
    actionStatus: {
      tag: 'mesures_concretes',
      source: {
        name: "Swissvotes (Université de Berne) — votation n° 580, initiative populaire « Contre l'immigration de masse »",
        url: 'https://swissvotes.ch/vote/580.00',
        accessedOn: '2026-10-20',
        note: "Initiative lancée par l'UDC, acceptée le 9 février 2014 par 50,3 % des votants et une majorité de cantons. Elle inscrit à l'article 121a de la Constitution des plafonds et contingents annuels d'immigration. Le Parlement l'a mise en œuvre en décembre 2016 sans contingents, par l'obligation d'annoncer les postes vacants aux offices de l'emploi dans les secteurs à fort chômage (swissinfo, 16 juin 2017 : https://www.swissinfo.ch/eng/politics/domestic-and-foreign-labour_cabinet-sets-details-for-hiring-preference-rules/43258282).",
      },
    },
    electoralHistory: [
      {
        label: 'Élections fédérales 2023',
        chamber: 'Conseil national',
        level: 'national',
        date: '2023-10-22',
        seats: 62,
        totalSeats: 200,
        votePercent: 27.9,
        source: {
          name: 'Wikipedia — 2023 Swiss federal election',
          url: 'https://en.wikipedia.org/wiki/2023_Swiss_federal_election',
          accessedOn: '2026-10-21',
          note: "En hausse par rapport à 2019 (25,6 %).",
        },
      },
      {
        label: 'Élections fédérales 2019',
        chamber: 'Conseil national',
        level: 'national',
        date: '2019-10-20',
        seats: 53,
        totalSeats: 200,
        votePercent: 25.59,
        source: {
          name: "Wikipedia — 2019 Swiss federal election",
          url: 'https://en.wikipedia.org/wiki/2019_Swiss_federal_election',
          accessedOn: '2026-09-15',
          note: "Recul de 12 sièges par rapport à 2015, le parti restant néanmoins le premier du Conseil national.",
        },
      },
    ],
    localImplantation: {
      summary:
        "Parti qui compte le plus de sièges dans les parlements cantonaux : plus d'un sur cinq en octobre 2025. Il détient en revanche moins d'un cinquième des sièges des gouvernements cantonaux.",
      source: {
        name: "SRF — SVP im Hoch: Ist der kantonale Trend auch der nationale Trend?",
        url: "https://www.srf.ch/news/schweiz/zwei-jahre-vor-den-wahlen-svp-im-hoch-ist-der-kantonale-trend-auch-der-nationale-trend",
        accessedOn: '2026-12-25',
      },
      moreSources: [
        {
          name: "Wikipedia — Swiss People's Party",
          url: "https://en.wikipedia.org/wiki/Swiss_People's_Party",
          accessedOn: '2026-12-25',
        },
      ],
    },
    founded: 1971,
    description:
      "Né le 22 septembre 1971 de la fusion du Parti des paysans, artisans et indépendants et du Parti démocratique suisse, réorienté vers le national-conservatisme à partir des années 1990 sous l'impulsion de Christoph Blocher.",
    descriptionSources: [
      {
        name: "Wikipédia — Union démocratique du centre",
        url: "https://fr.wikipedia.org/wiki/Union_d%C3%A9mocratique_du_centre",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'chega',
    name: 'Chega',
    countryCode: 'PT',
    positioning: 'National-populiste, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Deuxième force politique du pays, devançant le Parti socialiste (PS) après les élections législatives anticipées de mai 2025 consécutives à la chute du gouvernement. André Ventura est chef de l'opposition depuis le 3 juin 2025. Le gouvernement est dirigé par l'Alliance Démocratique (AD, centre-droit) de Luís Montenegro. En 2026, Ventura a porté Chega au second tour de l'élection présidentielle — une première pour l'extrême droite portugaise depuis la Révolution des Œillets : 23,5% le 18 janvier, puis 33,16% le 8 février face au socialiste António José Seguro (66,84%), qui devient le candidat le plus voté de l'histoire électorale portugaise.",
    electoralStatusSource: {
      name: "Wikipedia — Assembly of the Republic (Portugal)",
      url: "https://en.wikipedia.org/wiki/Assembly_of_the_Republic_(Portugal)",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — André Ventura",
        url: "https://en.wikipedia.org/wiki/Andr%C3%A9_Ventura",
        accessedOn: '2026-12-25',
      },
      {
        name: "Al Jazeera — Portugal votes in first presidential run-off in 40 years",
        url: "https://www.aljazeera.com/news/2026/2/8/polls-open-in-second-round-of-portugal-presidential-election",
        accessedOn: '2026-09-13',
      },
    ],
    currentSeats: [
      {
        chamber: "Assembleia da República",
        seats: 59,
        totalSeats: 230,
        source: {
          name: "Wikipedia — Assembly of the Republic (Portugal)",
          url: "https://en.wikipedia.org/wiki/Assembly_of_the_Republic_(Portugal)",
          accessedOn: '2026-12-25',
          note: "Le député Bruno Nunes a quitté le groupe le 11 décembre 2026.",
        },
      },
    ],
    officialWebsite: 'https://partidochega.pt',
    socialAccounts: [
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Chega » (Portugal)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'remigration',
      source: {
        name: "Diário de Notícias — Aproximação do Chega ao grupo Reconquista leva tema da remigração ao Parlamento",
        url: 'https://www.dn.pt/sociedade/aproximao-do-chega-ao-grupo-reconquista-leva-tema-da-remigrao-ao-parlamento',
        accessedOn: '2026-10-20',
        note: "Chega a inscrit un « Programme national de remigration » (Programa Nacional de Remigração), prévoyant une unité nationale d'exécution forcée, parmi ses propositions pour le budget de l'État 2026 (article du 21 novembre 2025). Le député Ricardo Reis a défendu la remigration au Parlement le 7 novembre 2025. Usage explicite du terme par le parti — critère central de la méthodologie de ce site.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: 'Diário da Cidadania',
        url: 'https://diariodacidadania.com/2025/04/24/com-foco-em-imigracao-chega-apresenta-propostas-polemicas-para-residencia-e-nacionalidade/',
        accessedOn: '2026-10-20',
        note: "Programme présenté le 23 avril 2025 : abrogation de l'accord de mobilité de la CPLP, accès à la nationalité réservé aux personnes ayant un lien réel avec le Portugal, contrat de travail exigé à l'entrée, cinq ans de résidence légale pour certaines prestations, expulsion des immigrés incapables de subvenir à leurs besoins, délit de séjour irrégulier. Statut à vérifier : le registre de l'Assemblée de la République n'a pas pu être consulté le 20 octobre 2026.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives anticipées 2025',
        chamber: 'Assembleia da República',
        level: 'national',
        date: '2025-05-18',
        seats: 60,
        totalSeats: 230,
        votePercent: 22.8,
        source: {
          name: "Wikipedia — 2025 Portuguese legislative election",
          url: "https://en.wikipedia.org/wiki/2025_Portuguese_legislative_election",
          accessedOn: '2026-12-25',
          note: "Devance le Parti socialiste (58 sièges) grâce au système électoral, malgré un nombre de voix inférieur à celui du PS dans le décompte national.",
        },
      },
      {
        label: 'Élections législatives 2024',
        chamber: 'Assembleia da República',
        level: 'national',
        date: '2024-03-10',
        seats: 50,
        totalSeats: 230,
        votePercent: 18.1,
        source: {
          name: "Wikipedia — 2024 Portuguese legislative election",
          url: "https://en.wikipedia.org/wiki/2024_Portuguese_legislative_election",
          accessedOn: '2026-12-25',
          note: "Le parti passe de 12 à 50 sièges et reste la troisième force du Parlement.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 2,
        totalSeats: 21,
        votePercent: 9.99,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Portugal",
          url: 'https://results.elections.europa.eu/en/national-results/portugal/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élection régionale des Açores 2024",
        chamber: "Assemblée législative des Açores",
        level: 'regional',
        date: '2024-02-04',
        seats: 5,
        totalSeats: 57,
        votePercent: 9.2,
        source: {
          name: "Wikipedia — 2024 Azorean regional election",
          url: 'https://en.wikipedia.org/wiki/2024_Azorean_regional_election',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élection régionale de Madère 2025",
        chamber: "Assemblée législative de Madère",
        level: 'regional',
        date: '2025-03-23',
        seats: 3,
        totalSeats: 47,
        votePercent: 5.5,
        source: {
          name: "Wikipedia — 2025 Madeiran regional election",
          url: 'https://en.wikipedia.org/wiki/2025_Madeiran_regional_election',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 2,
      totalCountryMeps: 21,
      europeanGroup: "Patriotes pour l'Europe (PfE)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
      },
    },
    localImplantation: {
      summary:
        "Aux élections locales du 12 octobre 2025, Chega remporte ses trois premières mairies (Albufeira, Entroncamento et São Vicente, à Madère), avec 11,86 % des voix. Il obtient 137 sièges dans les exécutifs municipaux, 118 de plus qu'en 2021, et 13 présidences de paroisse.",
      mayors: 3,
      mayorsOf: 308,
      localCouncillors: 137,
      source: {
        name: "Wikipedia — 2025 Portuguese local elections",
        url: "https://en.wikipedia.org/wiki/2025_Portuguese_local_elections",
        accessedOn: '2026-12-25',
      },
    },
    founded: 2019,
    description:
      "Fondé en 2019 par André Ventura, ancien commentateur sportif et membre du PSD. Un seul député élu en 2019, troisième force du Parlement en 2022 (12 sièges) et en 2024 (50), deuxième depuis 2025 (60).",
    descriptionSources: [
      {
        name: "Wikipedia — Chega",
        url: "https://en.wikipedia.org/wiki/Chega",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — André Ventura",
        url: "https://en.wikipedia.org/wiki/Andr%C3%A9_Ventura",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'pis',
    name: 'Prawo i Sprawiedliwość (PiS — Droit et Justice)',
    countryCode: 'PL',
    positioning: 'National-conservateur, populiste de droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Premier groupe d'opposition à la Diète (Sejm) avec 147 sièges sur 460, contre 194 élus en octobre 2023 : en juillet 2026, une scission menée par l'ancien Premier ministre Mateusz Morawiecki a donné naissance à un groupe distinct, Rozwój Plus (41 députés). Le parti avait gouverné de 2015 à 2023, jusqu'à la victoire de la coalition de Donald Tusk. Karol Nawrocki, élu président de la République en juin 2025 avec son soutien, a opposé son veto à 41 textes entre août 2025 et juillet 2026.",
    electoralStatusSource: {
      name: "Sejm RP — clubs et cercles parlementaires (10e législature), données ouvertes",
      url: "https://api.sejm.gov.pl/sejm/term10/clubs",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Euronews — Poland's opposition PiS splits ahead of crucial 2027 elections",
        url: "https://www.euronews.com/2026/07/24/polands-opposition-pis-splits-ahead-of-crucial-2027-elections",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Karol Nawrocki",
        url: "https://en.wikipedia.org/wiki/Karol_Nawrocki",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Sejm",
        seats: 147,
        totalSeats: 460,
        source: {
          name: "Sejm RP — clubs et cercles parlementaires (10e législature), données ouvertes",
          url: "https://api.sejm.gov.pl/sejm/term10/clubs",
          accessedOn: '2026-12-25',
        },
      },
      {
        chamber: "Sénat",
        seats: 31,
        totalSeats: 100,
        source: {
          name: "Wikipedia — Law and Justice",
          url: "https://en.wikipedia.org/wiki/Law_and_Justice",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://pis.org.pl',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/pisorgpl' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Prawo i Sprawiedliwosc » (Pologne)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste depuis 2005 (cas limite avant 2015) et d'extrême droite depuis 2005 (cas limite avant 2015). Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'Wikipedia — 2023 Polish referendum',
        url: 'https://en.wikipedia.org/wiki/2023_Polish_referendum',
        accessedOn: '2026-10-20',
        note: "Le gouvernement PiS a organisé le 15 octobre 2023 un référendum demandant notamment : « Soutenez-vous l'admission de milliers d'immigrés illégaux du Moyen-Orient et d'Afrique […] ? »",
      },
    },
    actionStatus: {
      tag: 'mesures_concretes',
      source: {
        name: "Sejm — ustawa z dnia 29 października 2021 r. o budowie zabezpieczenia granicy państwowej (registre ELI)",
        url: "https://api.sejm.gov.pl/eli/acts/DU/2021/1992",
        accessedOn: '2026-10-21',
        note: "Loi du 29 octobre 2021, adoptée sous le gouvernement PiS, sur la construction de la barrière à la frontière biélorusse, toujours en vigueur selon le registre ELI du Sejm. Le mur de 186 km et 5,5 m de haut a été achevé le 30 juin 2022 (Euronews : https://www.euronews.com/2022/06/30/poland-completes-186-kilometre-border-wall-with-belarus-after-migration-dispute).",
      },
    },
    actionStatusHistory: [
      {
        date: '2023-10-15',
        tag: 'mesures_concretes',
        note: "Référendum sur la relocalisation des migrants organisé le jour des législatives : invalidé faute de quorum (40,91% de participation contre les 50% requis), l'opposition ayant appelé au boycott.",
        source: {
          name: 'Wikipedia — 2023 Polish referendum',
          url: 'https://en.wikipedia.org/wiki/2023_Polish_referendum',
          accessedOn: '2026-09-13',
        },
      },
      {
        date: '2022-06-30',
        tag: 'mesures_concretes',
        note: "Achèvement du mur frontalier avec la Biélorussie (186 km).",
        source: {
          name: 'Euronews',
          url: 'https://www.euronews.com/2022/06/30/poland-completes-186-kilometre-border-wall-with-belarus-after-migration-dispute',
          accessedOn: '2026-09-13',
        },
      },
    ],
    electoralHistory: [
      {
        label: 'Élections législatives 2023',
        chamber: 'Sejm',
        level: 'national',
        date: '2023-10-15',
        seats: 194,
        totalSeats: 460,
        votePercent: 35.38,
        source: {
          name: 'Wikipedia — 2023 Polish parliamentary election',
          url: 'https://en.wikipedia.org/wiki/2023_Polish_parliamentary_election',
          accessedOn: '2026-09-13',
          note: "Premier parti en sièges et en voix, mais privé de majorité : les trois listes d'opposition réunies forment le gouvernement Tusk. Participation : 72,9 %.",
        },
      },
      {
        label: 'Élections sénatoriales 2023',
        chamber: 'Sénat',
        level: 'national',
        date: '2023-10-15',
        seats: 34,
        totalSeats: 100,
        votePercent: 34.81,
        source: {
          name: "Wikipedia — 2023 Polish parliamentary election",
          url: "https://en.wikipedia.org/wiki/2023_Polish_parliamentary_election",
          accessedOn: '2026-12-25',
          note: "Recul de 48 à 34 sièges par rapport à 2019.",
        },
      },
      {
        label: 'Élections législatives 2019',
        chamber: 'Sejm',
        level: 'national',
        date: '2019-10-13',
        seats: 235,
        totalSeats: 460,
        votePercent: 43.6,
        source: {
          name: 'Wikipedia — 2023 Polish parliamentary election',
          url: 'https://en.wikipedia.org/wiki/2023_Polish_parliamentary_election',
          accessedOn: '2026-09-13',
          note: 'Deuxième majorité absolue consécutive, après celle de 2015.',
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 20,
        totalSeats: 53,
        votePercent: 36.16,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Pologne",
          url: 'https://results.elections.europa.eu/en/national-results/poland/2024-2029/',
          accessedOn: '2026-12-23',
          note: "Liste Prawo i Sprawiedliwość, qui comprenait aussi Suwerenna Polska.",
        },
      },
      {
        label: "Élections locales 2024 (diétines de voïvodie)",
        chamber: "Diétines de voïvodie (16 assemblées régionales)",
        level: 'regional',
        date: '2024-04-07',
        seats: 239,
        totalSeats: 552,
        votePercent: 34.27,
        source: {
          name: "Wikipedia — 2024 Polish local elections",
          url: 'https://en.wikipedia.org/wiki/2024_Polish_local_elections',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 18,
      totalCountryMeps: 53,
      europeanGroup: "Conservateurs et réformistes européens (ECR)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Vingt élus en 2024 ; Waldemar Buda et Piotr Müller siègent désormais pour Rozwój Plus, dans le même groupe.",
      },
    },
    localImplantation: {
      summary:
        "Maillage territorial de premier plan : 239 sièges sur les 552 des assemblées régionales (sejmiks) aux élections locales d'avril 2024, avec 34,27% des voix au niveau national et la première place dans sept régions sur seize, principalement à l'est et au sud-est du pays. Le parti a toutefois perdu le contrôle de la plupart des exécutifs régionaux, faute d'alliés.",
      regionalCouncillors: 239,
      regionalCouncillorsOf: 552,
      source: {
        name: 'TVP World — Regional assembly results in the Polish local elections of 2024',
        url: 'https://tvpworld.com/76871385/detailed-outline-of-regional-assembly-results-in-the-polish-local-elections-of-2024',
        accessedOn: '2026-09-13',
      },
    },
    founded: 2001,
    description:
      "Fondé le 13 juin 2001 par les frères Jarosław et Lech Kaczyński, et dirigé par Jarosław Kaczyński depuis 2003. Au pouvoir de 2015 à 2023, il s'est opposé aux quotas européens de relocalisation des migrants et a fait construire une barrière à la frontière biélorusse. Sous ce gouvernement, en 2022, la Pologne a aussi délivré un visa de travail sur trois dans l'Union européenne.",
    descriptionSources: [
      {
        name: "Wikipedia — Law and Justice",
        url: "https://en.wikipedia.org/wiki/Law_and_Justice",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Belarus–Poland border barrier",
        url: "https://en.wikipedia.org/wiki/Belarus%E2%80%93Poland_border_barrier",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Polish cash-for-visa scandal",
        url: "https://en.wikipedia.org/wiki/Polish_cash-for-visa_scandal",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'konfederacja',
    name: 'Konfederacja',
    countryCode: 'PL',
    positioning: 'National-libertarien, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Groupe de seize députés à la Diète (Sejm), où le parti siège depuis 2019, dans l'opposition à la coalition gouvernementale menée par Donald Tusk (Koalicja Obywatelska) depuis décembre 2023. Krzysztof Bosak, coprésident du parti, est vice-maréchal (vice-président) de la Diète.",
    electoralStatusSource: {
      name: "Sejm RP — clubs et cercles parlementaires (10e législature), données ouvertes",
      url: "https://api.sejm.gov.pl/sejm/term10/clubs",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — Krzysztof Bosak",
        url: "https://en.wikipedia.org/wiki/Krzysztof_Bosak",
        accessedOn: '2026-10-21',
      },
      {
        name: "Wikipédia — Trzeci rząd Donalda Tuska",
        url: "https://pl.wikipedia.org/wiki/Trzeci_rz%C4%85d_Donalda_Tuska",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Sejm",
        seats: 16,
        totalSeats: 460,
        source: {
          name: "Sejm RP — clubs et cercles parlementaires (10e législature), données ouvertes",
          url: "https://api.sejm.gov.pl/sejm/term10/clubs",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://konfederacja.pl',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/KONFEDERACJA_' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Konfederacja Wolność i Niepodległość » (Pologne)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé d'extrême droite ; non codé populiste. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: "Sejm — impression n° 1043 (Xe législature)",
        url: "https://api.sejm.gov.pl/sejm/term10/prints/1043/1043.pdf",
        accessedOn: '2026-10-20',
        note: "Ses députés ont déposé le 6 février 2025 un projet de résolution contre la mise en œuvre du pacte européen sur la migration et l'asile.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Sejm — impression n° 1043 (Xe législature) : projet de résolution sur la non-mise en œuvre du pacte sur la migration et l'asile",
        url: 'https://api.sejm.gov.pl/sejm/term10/prints/1043/1043.pdf',
        accessedOn: '2026-10-20',
        note: "Projet de résolution déposé le 6 février 2025 par les députés de Konfederacja contre la mise en œuvre du pacte européen sur la migration et l'asile. Examiné avec deux autres projets, il a abouti le 9 juillet 2025 à une résolution non contraignante du Sejm « sur la politique migratoire et la protection de la frontière orientale » (M.P. 2025 poz. 683). Aucune proposition de loi migratoire déposée par des députés n'a été adoptée au cours de la législature ouverte en novembre 2023 (registre du Sejm : https://api.sejm.gov.pl/sejm/term10/processes?limit=5000).",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2023',
        chamber: 'Sejm',
        level: 'national',
        date: '2023-10-15',
        seats: 18,
        totalSeats: 460,
        votePercent: 7.16,
        source: {
          name: "Wikipedia — 2023 Polish parliamentary election",
          url: 'https://en.wikipedia.org/wiki/2023_Polish_parliamentary_election',
          accessedOn: '2026-09-15',
        },
      },
      {
        label: 'Élections législatives 2019',
        chamber: 'Sejm',
        level: 'national',
        date: '2019-10-13',
        seats: 11,
        totalSeats: 460,
        votePercent: 6.81,
        source: {
          name: "Wikipedia — 2019 Polish parliamentary election",
          url: "https://en.wikipedia.org/wiki/2019_Polish_parliamentary_election",
          accessedOn: '2026-12-25',
          note: "Premières élections législatives de la coalition, formée en décembre 2018.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 6,
        totalSeats: 53,
        votePercent: 12.08,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Pologne",
          url: 'https://results.elections.europa.eu/en/national-results/poland/2024-2029/',
          accessedOn: '2026-12-23',
          note: "Liste Konfederacja Wolność i Niepodległość, qui comprenait aussi la Konfederacja Korony Polskiej, le Ruch Narodowy et Nowa Nadzieja.",
        },
      },
      {
        label: "Élections locales 2024 (diétines de voïvodie)",
        chamber: "Diétines de voïvodie (16 assemblées régionales)",
        level: 'regional',
        date: '2024-04-07',
        seats: 6,
        totalSeats: 552,
        votePercent: 7.23,
        source: {
          name: "Wikipedia — 2024 Polish local elections",
          url: 'https://en.wikipedia.org/wiki/2024_Polish_local_elections',
          accessedOn: '2026-12-23',
          note: "Liste « Konfederacja i Bezpartyjni Samorządowcy » (Confédération et élus locaux sans étiquette).",
        },
      },
    ],
    europeanRepresentation: {
      meps: 5,
      totalCountryMeps: 53,
      europeanGroup: "Patriotes pour l'Europe (PfE, 3 élus) et Europe des nations souveraines (ESN, 2 élus)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Six élus en 2024 ; Grzegorz Braun, exclu de la Konfederacja début 2025, siège pour Konfederacja Korony Polskiej.",
      },
    },
    localImplantation: {
      summary:
        "Aux élections locales du 7 avril 2024, sa liste commune avec les élus locaux sans étiquette (Bezpartyjni Samorządowcy) obtient 7,23 % des voix et 6 des 552 sièges des diétines de voïvodie.",
      source: {
        name: "Wikipedia — 2024 Polish local elections",
        url: "https://en.wikipedia.org/wiki/2024_Polish_local_elections",
        accessedOn: '2026-12-25',
      },
    },
    founded: 2018,
    description:
      "Coalition fondée le 6 décembre 2018 et enregistrée le 25 juillet 2019 sous le nom de Konfederacja Wolność i Niepodległość. Elle réunit des courants nationalistes (Ruch Narodowy) et libertariens (Nowa Nadzieja). Coprésidée par Krzysztof Bosak et Sławomir Mentzen.",
    descriptionSources: [
      {
        name: "Wikipedia — Confederation Liberty and Independence",
        url: "https://en.wikipedia.org/wiki/Confederation_Liberty_and_Independence",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'konfederacja-korony-polskiej',
    name: 'Konfederacja Korony Polskiej (KKP)',
    countryCode: 'PL',
    positioning: 'National-catholique, ultranationaliste, extrême droite',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Trois députés à la Diète depuis juin 2025 (dont un ancien député du PiS ayant fait défection en juin 2025), suffisant pour former un groupe parlementaire (koło) autonome — sans avoir remporté de siège lors d'une élection dédiée. Grzegorz Braun, président du parti, a terminé quatrième à l'élection présidentielle de mai 2025 avec 6,3 % des voix. Il avait été exclu de la Konfederacja le 17 janvier 2025, pour avoir maintenu sa candidature contre l'avis des instances de la coalition.",
    electoralStatusSource: {
      name: "Sejm RP — clubs et cercles parlementaires (10e législature), données ouvertes",
      url: "https://api.sejm.gov.pl/sejm/term10/clubs",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Notes from Poland — Polish far-right leader Braun again stripped of legal immunity",
        url: "https://notesfrompoland.com/2025/11/13/polish-far-right-leader-braun-again-stripped-of-legal-immunity-by-european-parliament/",
        accessedOn: '2026-09-09',
      },
      {
        name: "Wikipedia — Confederation of the Polish Crown",
        url: "https://en.wikipedia.org/wiki/Confederation_of_the_Polish_Crown",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Sejm",
        seats: 3,
        totalSeats: 460,
        source: {
          name: "Sejm RP — clubs et cercles parlementaires (10e législature), données ouvertes",
          url: "https://api.sejm.gov.pl/sejm/term10/clubs",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://konfederacjakoronypolskiej.pl',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/GrzegorzBraun_', leader: 'Grzegorz Braun' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Konfederacja Korony Polskiej » (Pologne)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé d'extrême droite ; non codé populiste. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'Wikipedia — Grzegorz Braun',
        url: 'https://en.wikipedia.org/wiki/Grzegorz_Braun',
        accessedOn: '2026-10-20',
        note: "Son président Grzegorz Braun prône la sortie de la Pologne de l'UE et la fin de « toute nouvelle immigration ukrainienne » ; il a mené une campagne « Stop à l'ukrainisation de la Pologne ».",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Sejm — registre des procédures législatives de la Xe législature (API officielle)",
        url: 'https://api.sejm.gov.pl/sejm/term10/processes?limit=5000',
        accessedOn: '2026-10-20',
        note: "Parti d'opposition sans participation gouvernementale. Aucune proposition de loi migratoire déposée par des députés n'a été adoptée au cours de la législature ouverte en novembre 2023.",
      },
    },
    europeanRepresentation: {
      meps: 1,
      totalCountryMeps: 53,
      europeanGroup: "Non-inscrits",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Grzegorz Braun, élu en 2024 sur la liste de la Konfederacja, dont il a été exclu début 2025.",
      },
    },
    founded: 2019,
    description:
      "Fondé en 2019 par Grzegorz Braun, réalisateur et homme politique, sur une ligne national-catholique et ultranationaliste. Membre de la Konfederacja jusqu'au 17 janvier 2025 : la coalition a alors exclu le parti et son fondateur, candidat à l'élection présidentielle contre l'avis de ses instances.",
    descriptionSources: [
      {
        name: "Wikipedia — Confederation of the Polish Crown",
        url: "https://en.wikipedia.org/wiki/Confederation_of_the_Polish_Crown",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'fremskrittspartiet',
    name: 'Fremskrittspartiet (FrP)',
    countryCode: 'NO',
    positioning: 'National-populiste, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Meilleur résultat électoral de son histoire aux élections législatives de septembre 2025 (23,8% des voix, 47 sièges sur 169). Le bloc rouge-vert emmené par le Parti travailliste conserve toutefois sa majorité, avec une marge plus étroite qu'en 2021. Le FrP reste dans l'opposition au Storting.",
    electoralStatusSource: {
      name: "Wikipedia — Støre Cabinet",
      url: "https://en.wikipedia.org/wiki/St%C3%B8re_Cabinet",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "NRK — Ny valgstudie: Ideologisk skifte mot høyre",
        url: "https://www.nrk.no/norge/ny-valgstudie_-ideologisk-skifte-mot-hoyre-1.17991477",
        accessedOn: '2026-09-07',
      },
    ],
    currentSeats: [
      {
        chamber: "Storting",
        seats: 47,
        totalSeats: 169,
        source: {
          name: "Stortinget, données ouvertes — députés en exercice",
          url: "https://data.stortinget.no/eksport/dagensrepresentanter?format=json",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://www.frp.no',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/Fremskrittsp' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Fremskrittspartiet » (Norvège)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite (cas limite). Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'FrP — partiprogram 2025-2029',
        url: 'https://www.frp.no/files/Program/2025/FrP-Partiprogram-2025-2029.pdf',
        accessedOn: '2026-10-20',
        note: "Programme 2025-2029 : rendre impossible l'obtention d'un titre de séjour par une demande d'asile à la frontière, traitement des demandes dans des centres hors d'Europe, arrêt de principe de l'accueil des réfugiés réinstallés, « contrat d'intégration » pour les immigrés non occidentaux. Le rythme de l'immigration y est jugé « non soutenable » pour le modèle social.",
      },
    },
    actionStatus: {
      tag: 'mesures_concretes',
      source: {
        name: "Lovdata — utlendingsloven § 41 a (24-årskrav for familieetablering), texte consolidé",
        url: "https://lovdata.no/dokument/NL/lov/2008-05-15-35/KAPITTEL_6",
        accessedOn: '2026-10-20',
        note: "Exigence d'âge de 24 ans pour l'installation en Norvège d'un conjoint ou concubin (article 41 a de la loi sur les étrangers), introduite par la loi du 17 juin 2016 n° 58 « innstramninger II » (Prop. 90 L (2015-2016)), projet du gouvernement Solberg dont le FrP était membre, en vigueur depuis le 1er janvier 2017 et toujours présente dans le texte consolidé (Lovdata : https://lovdata.no/dokument/LTI/lov/2016-06-17-58). Le parti est dans l'opposition depuis 2020.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2025',
        chamber: 'Storting',
        level: 'national',
        date: '2025-09-08',
        seats: 47,
        totalSeats: 169,
        votePercent: 23.8,
        source: {
          name: "Wikipedia — 2025 Norwegian parliamentary election",
          url: "https://en.wikipedia.org/wiki/2025_Norwegian_parliamentary_election",
          accessedOn: '2026-12-25',
          note: "Meilleur résultat du parti à une élection législative.",
        },
      },
      {
        label: 'Élections législatives 2021',
        chamber: 'Storting',
        level: 'national',
        date: '2021-09-13',
        seats: 21,
        totalSeats: 169,
        votePercent: 11.61,
        source: {
          name: "Wikipedia — 2021 Norwegian parliamentary election",
          url: 'https://en.wikipedia.org/wiki/2021_Norwegian_parliamentary_election',
          accessedOn: '2026-09-15',
          note: "Recul de 6 sièges et de 3,58 points par rapport à 2017.",
        },
      },
      {
        label: "Élections de comté 2023",
        chamber: "Conseils de comté (fylkesting)",
        level: 'regional',
        date: '2023-09-11',
        seats: 87,
        totalSeats: 664,
        votePercent: 12.46,
        source: {
          name: "Wikipedia — 2023 Norwegian local elections",
          url: 'https://en.wikipedia.org/wiki/2023_Norwegian_local_elections',
          accessedOn: '2026-12-23',
        },
      },
    ],
    localImplantation: {
      summary:
        "Troisième parti aux élections locales du 11 septembre 2023, avec 11,4 % des voix dans les communes et 948 conseillers municipaux, 247 de plus qu'en 2019.",
      localCouncillors: 948,
      source: {
        name: "Wikipedia — 2023 Norwegian local elections",
        url: "https://en.wikipedia.org/wiki/2023_Norwegian_local_elections",
        accessedOn: '2026-12-25',
      },
    },
    founded: 1973,
    description:
      "Fondé en 1973 comme parti anti-impôts (Anders Langes Parti), réorienté vers un profil national-populiste centré sur l'immigration à partir des années 1980-1990. A participé au gouvernement Solberg de 2013 à 2020.",
    descriptionSources: [
      {
        name: "Wikipedia — Progress Party (Norway)",
        url: "https://en.wikipedia.org/wiki/Progress_Party_(Norway)",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'spd-cz',
    name: 'Svoboda a přímá demokracie (SPD)',
    countryCode: 'CZ',
    positioning: 'National-populiste, droite radicale',
    electoralStatus: 'pouvoir',
    electoralStatusDetail:
      "Au gouvernement depuis le 15 décembre 2025, en coalition avec ANO d'Andrej Babiš et Motoristé sobě, après les élections législatives d'octobre 2025. Tomio Okamura, président du parti, préside la Chambre des députés depuis le 5 novembre 2025. Le SPD a obtenu trois ministères : la Défense (Jaromír Zůna), les Transports (Ivan Bednárik) et l'Agriculture (Martin Šebestyán).",
    electoralStatusSource: {
      name: "Wikipedia — Third cabinet of Andrej Babiš",
      url: "https://en.wikipedia.org/wiki/Third_cabinet_of_Andrej_Babi%C5%A1",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — Tomio Okamura",
        url: "https://en.wikipedia.org/wiki/Tomio_Okamura",
        accessedOn: '2026-12-25',
      },
      {
        name: "iRozhlas",
        url: "https://www.irozhlas.cz/zpravy-domov/tomio-okamura-byl-ano-spd-a-motoristy-nominovan-do-cela-snemovny-program-koalice_2510291414_cen",
        accessedOn: '2026-09-07',
      },
    ],
    currentSeats: [
      {
        chamber: "Chambre des députés",
        seats: 15,
        totalSeats: 200,
        source: {
          name: "Chambre des députés tchèque — groupes parlementaires",
          url: "https://www.psp.cz/sqw/organy2.sqw?k=1",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://www.spd.cz',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/SPD_CZ' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Svoboda a prímá demokracie » (Tchéquie)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: "ČTK (České noviny) — Program SPD se soustředí na zlevnění energií či potravin, bydlení či bezpečnost",
        url: 'https://www.ceskenoviny.cz/zpravy/2718106',
        accessedOn: '2026-10-20',
        note: "Programme des législatives de 2025 (dépêche du 8 septembre 2025) : rejet de la migration et du pacte européen sur la migration et l'asile, révision des titres de séjour de tous les migrants. Le député Jaroslav Foldyna a promis le renvoi de tous les migrants en situation irrégulière.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: 'iRozhlas',
        url: 'https://www.irozhlas.cz/zpravy-domov/okamura-chce-aby-se-spd-podilelo-na-vlade-s-ano-zminil-ministerstva-vnitra_2510051407_job',
        unverified: "article d'iRozhlas et registre de la Chambre des députés inaccessibles le 2026-10-20",
        note: "Au gouvernement depuis fin 2025, sans le ministère de l'Intérieur. Statut à vérifier : le registre de la Chambre des députés (psp.cz) n'a pas pu être consulté le 20 octobre 2026 (accès automatisé refusé). Les textes migratoires adoptés depuis son entrée au gouvernement n'ont pas été examinés.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections sénatoriales 2026',
        chamber: 'Sénat',
        level: 'national',
        date: '2026-10-09',
        seats: 0,
        totalSeats: 81,
        seatsContested: 27,
        votePercent: 4.96,
        source: {
          name: 'Wikipedia — 2026 Czech Senate election',
          url: 'https://en.wikipedia.org/wiki/2026_Czech_Senate_election',
          accessedOn: '2026-10-20',
          note: 'Pourcentage du premier tour ; 27 sièges sur 81 étaient renouvelés et aucun candidat du parti ne s’est qualifié pour le second tour.',
        },
      },
      {
        label: 'Élections législatives 2025',
        chamber: 'Chambre des députés',
        level: 'national',
        date: '2025-10-03',
        seats: 15,
        totalSeats: 200,
        votePercent: 7.78,
        source: {
          name: "Wikipedia — 2025 Czech parliamentary election",
          url: "https://en.wikipedia.org/wiki/2025_Czech_parliamentary_election",
          accessedOn: '2026-12-25',
          note: "Liste du SPD, qui accueillait des candidats de Trikolora, de PRO et de Svobodní.",
        },
      },
      {
        label: 'Élections législatives 2021',
        chamber: 'Chambre des députés',
        level: 'national',
        date: '2021-10-09',
        seats: 20,
        totalSeats: 200,
        votePercent: 9.56,
        source: {
          name: "Wikipedia — 2021 Czech parliamentary election",
          url: 'https://en.wikipedia.org/wiki/2021_Czech_parliamentary_election',
          accessedOn: '2026-09-15',
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-08',
        seats: 1,
        totalSeats: 21,
        votePercent: 5.73,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Tchéquie",
          url: 'https://results.elections.europa.eu/en/national-results/czechia/2024-2029/',
          accessedOn: '2026-12-23',
          note: "Liste commune SPD a Trikolora (Svoboda a přímá demokracie, Trikolóra hnutí občanů).",
        },
      },
      {
        label: "Élections régionales 2024",
        chamber: "Conseils régionaux (13 régions)",
        level: 'regional',
        date: '2024-09-21',
        seats: 32,
        totalSeats: 675,
        votePercent: undefined,
        source: {
          name: "Wikipedia — 2024 Czech regional elections",
          url: 'https://en.wikipedia.org/wiki/2024_Czech_regional_elections',
          accessedOn: '2026-12-23',
          note: "Élus membres du SPD. Le parti s'est présenté dans plusieurs régions sur des listes communes avec Trikolora et PRO ; la source ne donne pas de pourcentage national pour le parti seul.",
        },
      },
    ],
    europeanRepresentation: {
      meps: 1,
      totalCountryMeps: 21,
      europeanGroup: "Europe des nations souveraines (ESN)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Ivan David, élu en 2024.",
      },
    },
    founded: 2015,
    description:
      "Fondé en 2015 par Tomio Okamura après sa rupture avec le parti Aube de la démocratie directe. Okamura en est le président depuis la fondation.",
    descriptionSources: [
      {
        name: "Wikipedia — Freedom and Direct Democracy",
        url: "https://en.wikipedia.org/wiki/Freedom_and_Direct_Democracy",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'elliniki-lisi',
    name: 'Ελληνική Λύση (Solution grecque)',
    countryCode: 'GR',
    positioning: 'National-conservateur, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Onze députés à la Vouli (Parlement hellénique), sur 300 sièges, contre douze élus en juin 2023. Kyriakos Velopoulos, fondateur et président du parti, siège dans l'opposition ; le pays est dirigé par le gouvernement de la Nouvelle Démocratie (ND) de Kyriakos Mitsotakis.",
    electoralStatusSource: {
      name: "Wikipedia — Hellenic Parliament",
      url: "https://en.wikipedia.org/wiki/Hellenic_Parliament",
      accessedOn: '2026-12-25',
    },
    currentSeats: [
      {
        chamber: "Vouli ton Ellinon",
        seats: 11,
        totalSeats: 300,
        source: {
          name: "Wikipedia — Hellenic Parliament",
          url: "https://en.wikipedia.org/wiki/Hellenic_Parliament",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://elliniki-lisi.gr',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/kvelopoulos', leader: 'Kyriakos Velopoulos' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Elliniki Lisi » (Grèce)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'Enikos.gr',
        url: 'https://www.enikos.gr/politics/velopoulos-i-ellada-den-antechei-alles-metanasteftikes-roes-entoni-kritiki-gia-ton-kyvernitiko-anaschimatismo/2595253/',
        accessedOn: '2026-10-20',
        note: "Son président Kyriakos Velopoulos a déclaré le 9 juin 2026, lors du débat sur la loi de mise en œuvre du pacte européen, que « la Grèce et les Grecs ne supportent plus d'autres flux » et que les frontières doivent être gardées.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: 'Newsit.gr',
        url: 'https://www.newsit.gr/politikh/vouli-me-tis-psifous-tis-nd-perase-apo-tin-epitropi-to-nomosxedio-gia-to-asylo-kai-ti-metanasteysi/4694513/',
        accessedOn: '2026-10-20',
        note: "Parti d'opposition sans participation gouvernementale : a voté contre, sur le principe, le projet de loi sur l'asile et la migration du gouvernement ND en commission (4 juin 2026). Statut à vérifier : le registre du Parlement grec n'a pas pu être consulté le 20 octobre 2026.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives de juin 2023',
        chamber: 'Vouli ton Ellinon',
        level: 'national',
        date: '2023-06-25',
        seats: 12,
        totalSeats: 300,
        votePercent: 4.44,
        source: {
          name: 'Wikipedia — June 2023 Greek parliamentary election',
          url: 'https://en.wikipedia.org/wiki/June_2023_Greek_parliamentary_election',
          accessedOn: '2026-09-09',
        },
      },
      {
        label: 'Élections législatives de mai 2023',
        chamber: 'Vouli ton Ellinon',
        level: 'national',
        date: '2023-05-21',
        seats: 16,
        totalSeats: 300,
        votePercent: 4.45,
        source: {
          name: 'Wikipedia — May 2023 Greek parliamentary election',
          url: 'https://en.wikipedia.org/wiki/May_2023_Greek_parliamentary_election',
          accessedOn: '2026-09-09',
          note: "Scrutin sans prime majoritaire ; le second tour de juin 2023, avec prime au premier parti, a réduit le nombre de sièges de la plupart des petits partis dont Elliniki Lisi.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 2,
        totalSeats: 21,
        votePercent: 9.3,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Grèce",
          url: 'https://results.elections.europa.eu/en/national-results/greece/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 2,
      totalCountryMeps: 21,
      europeanGroup: "Conservateurs et réformistes européens (ECR)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Emmanouil Fragkos et Galato Alexandraki.",
      },
    },
    founded: 2016,
    description:
      "Fondé le 28 juin 2016 par Kyriakos Velopoulos, qui le préside depuis. Journaliste et présentateur de télévision, il avait été député du parti LAOS de 2007 à 2012, puis membre de Nouvelle Démocratie jusqu'en 2015.",
    descriptionSources: [
      {
        name: "Wikipedia — Greek Solution",
        url: "https://en.wikipedia.org/wiki/Greek_Solution",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Kyriakos Velopoulos",
        url: "https://en.wikipedia.org/wiki/Kyriakos_Velopoulos",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'niki-grece',
    name: 'Νίκη (Victoire / NIKI)',
    countryCode: 'GR',
    positioning: 'Ultra-conservateur, orthodoxe-nationaliste, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Huit députés à la Vouli (Parlement hellénique), contre dix élus en juin 2023, lors de l'entrée du parti au Parlement ; l'un d'eux, Nikos Vrettos, a été exclu en septembre 2025. Parti centré sur la primauté de l'Église orthodoxe sur l'État et les thématiques de « guerre culturelle » (opposition à l'avortement, à l'immigration et au mariage homosexuel). Dans l'opposition face au gouvernement de la Nouvelle Démocratie.",
    electoralStatusSource: {
      name: "Wikipedia — Hellenic Parliament",
      url: "https://en.wikipedia.org/wiki/Hellenic_Parliament",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "CNN Greece — Διαγράφηκε από τη «ΝΙΚΗ» ο Νίκος Βρεττός",
        url: "https://www.cnn.gr/politiki/story/497610/diagrafike-apo-ti-niki-o-nikos-vrettos-stous-okto-vouleftes-i-koinovouleftiki-omada",
        accessedOn: '2026-12-25',
      },
      {
        name: "Al Jazeera — Very worrying: Three far-right parties enter Greek parliament",
        url: "https://www.aljazeera.com/news/2023/6/30/very-worrying-three-far-right-parties-enter-greek-parliament",
        accessedOn: '2026-09-09',
      },
    ],
    currentSeats: [
      {
        chamber: "Vouli ton Ellinon",
        seats: 8,
        totalSeats: 300,
        source: {
          name: "Wikipedia — Hellenic Parliament",
          url: "https://en.wikipedia.org/wiki/Hellenic_Parliament",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://nikh.gr',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/NIKI_official_' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Δημοκρατικό Πατριωτικό Κίνημα \"ΝΙΚΗ\" » (Grèce)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'Al Jazeera',
        url: 'https://www.aljazeera.com/news/2023/6/30/very-worrying-three-far-right-parties-enter-greek-parliament',
        accessedOn: '2026-10-20',
        note: "Parti chrétien orthodoxe que l'analyste Georgios Samaras décrit comme le premier en Grèce à « investir autant dans les guerres culturelles » (Al Jazeera, 30 juin 2023). Sa position migratoire reste à documenter.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Parlement hellénique — projets et propositions de loi déposés",
        url: "https://www.hellenicparliament.gr/Nomothetiko-Ergo/Katatethenta-Nomosxedia",
        unverified: "registre du Parlement grec inaccessible le 2026-10-20",
        note: "Parti d'opposition sans participation gouvernementale. Statut à vérifier : le registre du Parlement grec n'a pas pu être consulté le 20 octobre 2026 (accès automatisé refusé).",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives de juin 2023',
        chamber: 'Vouli ton Ellinon',
        level: 'national',
        date: '2023-06-25',
        seats: 10,
        totalSeats: 300,
        votePercent: 3.7,
        source: {
          name: "Wikipedia — June 2023 Greek parliamentary election",
          url: "https://en.wikipedia.org/wiki/June_2023_Greek_parliamentary_election",
          accessedOn: '2026-12-25',
          note: "Première entrée au Parlement, quatre ans après sa fondation.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 1,
        totalSeats: 21,
        votePercent: 4.37,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Grèce",
          url: 'https://results.elections.europa.eu/en/national-results/greece/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 1,
      totalCountryMeps: 21,
      europeanGroup: "Non-inscrits",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Nikos Anadiotis, premier élu du parti au Parlement européen.",
      },
    },
    founded: 2019,
    description:
      "Fondé en 2019 par Dimitris Natsios, théologien orthodoxe. Parti resté marginal jusqu'à son entrée au Parlement aux élections législatives de 2023.",
    descriptionSources: [
      {
        name: "Wikipedia — Niki (Greek political party)",
        url: "https://en.wikipedia.org/wiki/Niki_(Greek_political_party)",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'spartiates',
    name: 'Σπαρτιάτες (Spartiates / Spartans)',
    countryCode: 'GR',
    positioning: 'Extrême droite, ultranationaliste',
    electoralStatus: 'extra-parlementaire',
    electoralStatusDetail:
      "Plus aucun siège au Parlement. Douze députés avaient été élus en juin 2023, un résultat largement attribué au soutien affiché d'Ilias Kasidiaris, ancien député d'Aube dorée condamné pour avoir dirigé une organisation criminelle, dont le propre parti (Ethniko Komma – Ellines) avait été écarté du scrutin par la justice. Le 10 juin 2025, la Cour suprême spéciale a annulé l'élection de trois d'entre eux, dont le président du parti, Vassilis Stigkas, au motif que les électeurs avaient été trompés sur la direction réelle du parti. Le groupe a été dissous le 12 juin 2025 ; ses deux derniers membres siègent comme indépendants.",
    electoralStatusSource: {
      name: "Proto Thema — The Electoral Court decides for the Spartans: three MPs lose their seats, including Stigas",
      url: "https://en.protothema.gr/2025/06/10/the-electoral-court-decides-for-the-spartans-three-mps-lose-their-seats-including-stigas/",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — Spartans (Greek political party)",
        url: "https://en.wikipedia.org/wiki/Spartans_(Greek_political_party)",
        accessedOn: '2026-12-25',
      },
      {
        name: "NBC News — Greece election far right Spartans",
        url: "https://www.nbcnews.com/news/world/election-greece-right-wing-spartans-trend-europe-italy-lepen-vox-rcna91094",
        accessedOn: '2026-09-09',
      },
      {
        name: "Wikipedia — Ilias Kasidiaris",
        url: "https://en.wikipedia.org/wiki/Ilias_Kasidiaris",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Vouli ton Ellinon",
        seats: 0,
        totalSeats: 300,
        source: {
          name: "Wikipedia — Hellenic Parliament",
          url: "https://en.wikipedia.org/wiki/Hellenic_Parliament",
          accessedOn: '2026-12-25',
          note: "Groupe dissous le 12 juin 2025 ; deux élus de 2023 siègent parmi les indépendants.",
        },
      },
    ],
    officialWebsite: 'https://spartiates.gr',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/spartiates_PO' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Σπαρτιάτες » (Grèce)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste (cas limite) et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'NBC News',
        url: 'https://www.nbcnews.com/news/world/election-greece-right-wing-spartans-trend-europe-italy-lepen-vox-rcna91094',
        accessedOn: '2026-10-20',
        note: "Décrit comme « un groupe nativiste d'extrême droite », largement considéré comme le descendant direct d'Aube dorée (NBC News, 27 juin 2023).",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Parlement hellénique — projets et propositions de loi déposés",
        url: "https://www.hellenicparliament.gr/Nomothetiko-Ergo/Katatethenta-Nomosxedia",
        unverified: "registre du Parlement grec inaccessible le 2026-10-20",
        note: "Aucune participation gouvernementale. Statut à vérifier : le registre du Parlement grec n'a pas pu être consulté le 20 octobre 2026 (accès automatisé refusé).",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives de juin 2023',
        chamber: 'Vouli ton Ellinon',
        level: 'national',
        date: '2023-06-25',
        seats: 12,
        totalSeats: 300,
        votePercent: 4.68,
        source: {
          name: 'NBC News',
          url: 'https://www.nbcnews.com/news/world/election-greece-right-wing-spartans-trend-europe-italy-lepen-vox-rcna91094',
          accessedOn: '2026-09-09',
        },
      },
    ],
    europeanRepresentation: {
      meps: 0,
      totalCountryMeps: 21,
      source: {
        name: "Wikipedia — 2024 European Parliament election in Greece",
        url: "https://en.wikipedia.org/wiki/2024_European_Parliament_election_in_Greece",
        accessedOn: '2026-12-25',
        note: "Le parti a été écarté des élections européennes de 2024 par la justice, en raison de ses liens avec Aube dorée.",
      },
    },
    founded: 2017,
    description:
      "Fondé le 5 décembre 2017 par Vassilis Stigkas. Beaucoup de ses députés élus en juin 2023 venaient d'Aube dorée ou du parti d'Ilias Kasidiaris, exclu du scrutin par la justice ; le parti a été décrit comme une continuation d'Aube dorée.",
    descriptionSources: [
      {
        name: "Wikipedia — Spartans (Greek political party)",
        url: "https://en.wikipedia.org/wiki/Spartans_(Greek_political_party)",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'aur',
    name: 'Alianța pentru Unirea Românilor (AUR)',
    countryCode: 'RO',
    positioning: 'National-souverainiste, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Premier groupe d'opposition à la Chambre des députés (62 députés) ; 29 sénateurs. Le 20 octobre 2026, le parti a boycotté le vote d'investiture du gouvernement minoritaire de Luca Niculescu (PSD et technocrates), approuvé par 280 voix contre 58. Son président, George Simion, avait perdu le second tour de l'élection présidentielle de mai 2025 face à Nicușor Dan.",
    electoralStatusSource: {
      name: "Chambre des députés de Roumanie — groupe AUR (législature 2024-2028)",
      url: "https://www.cdep.ro/ords/pls/parlam/structura2015.gp?cam=2&leg=2024&idl=1&idg=2",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Sénat de Roumanie — groupes parlementaires",
        url: "https://www.senat.ro/EnumGrupuri.aspx",
        accessedOn: '2026-12-25',
      },
      {
        name: "OSW — Romania's new government: crisis over, uncertainty ahead",
        url: "https://www.osw.waw.pl/en/publikacje/analyses/2026-10-22/romanias-new-government-crisis-over-uncertainty-ahead",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — George Simion",
        url: "https://en.wikipedia.org/wiki/George_Simion",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Chambre des députés",
        seats: 62,
        totalSeats: 331,
        source: {
          name: "Chambre des députés de Roumanie — groupe AUR (législature 2024-2028)",
          url: "https://www.cdep.ro/ords/pls/parlam/structura2015.gp?cam=2&leg=2024&idl=1&idg=2",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://partidulaur.ro',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/partidulaur' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Alianța pentru Unirea Românilor » (Roumanie)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'remigration',
      source: {
        name: "Realitatea — George Simion : Pentru milioane de europeni, remigrația a devenit o politică necesară",
        url: 'https://www.realitatea.net/stiri/politica/george-simion-pentru-milioane-de-europeni-remigratia-a-devenit-o-politica-necesara-snhudo',
        accessedOn: '2026-10-20',
        note: "Le 20 juin 2026, lors d'une conférence coorganisée par le parti au Parlement roumain, le président de l'AUR George Simion a déclaré que « pour des millions d'Européens, la remigration est devenue une politique nécessaire », en la définissant comme le retour des personnes en situation irrégulière. Usage explicite du terme par le dirigeant du parti — critère central de la méthodologie de ce site.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: 'Digi24',
        url: 'https://www.digi24.ro/video/george-simion-dupa-votul-din-parlament-pe-bugetul-2026-opozitie-totala-aur-contesta-legea-la-ccr-3687189',
        accessedOn: '2026-10-20',
        note: "Parti d'opposition : son président George Simion a annoncé une « opposition totale » et contesté la loi de budget 2026 devant la Cour constitutionnelle (Digi24, 20 mars 2026). Statut à vérifier : le registre de la Chambre des députés roumaine n'a pas pu être consulté le 20 octobre 2026.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2024',
        chamber: 'Chambre des députés',
        level: 'national',
        date: '2024-12-01',
        seats: 63,
        totalSeats: 331,
        votePercent: 18.01,
        source: {
          name: "Wikipedia — 2024 Romanian parliamentary election",
          url: "https://en.wikipedia.org/wiki/2024_Romanian_parliamentary_election",
          accessedOn: '2026-12-25',
          note: "Deuxième parti du pays, avec 30 sièges de plus qu'en 2020 ; il obtient aussi 28 des 134 sièges pourvus au Sénat.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 6,
        totalSeats: 33,
        votePercent: 14.93,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Roumanie",
          url: 'https://results.elections.europa.eu/en/national-results/romania/2024-2029/',
          accessedOn: '2026-12-23',
          note: "Liste de l'Alianța pentru Unirea Românilor, qui comprenait aussi le Partidul Național Conservator Român et le Partidul Români Pentru România.",
        },
      },
      {
        label: "Élections locales 2024 (conseils de județ)",
        chamber: "Conseils de județ",
        level: 'regional',
        date: '2024-06-09',
        seats: 159,
        totalSeats: 1338,
        votePercent: 10.7,
        source: {
          name: "Wikipedia — 2024 Romanian local elections",
          url: 'https://en.wikipedia.org/wiki/2024_Romanian_local_elections',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 3,
      totalCountryMeps: 33,
      europeanGroup: "Conservateurs et réformistes européens (ECR)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Six élus en 2024 sur la liste de l'Alliance AUR ; Claudiu Târziu, Șerban Dimitrie Sturdza et Cristian Terheș siègent pour d'autres partis, dans le même groupe.",
      },
    },
    founded: 2019,
    description:
      'Fondé en 2019 par George Simion et Claudiu Târziu sur une ligne unioniste (rattachement de la Moldavie), souverainiste et traditionaliste.',
    descriptionSources: [
      {
        name: "Wikipedia — Alliance for the Union of Romanians",
        url: "https://en.wikipedia.org/wiki/Alliance_for_the_Union_of_Romanians",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'sos-romania',
    name: 'S.O.S. România',
    countryCode: 'RO',
    positioning: 'National-souverainiste, ultra-conservateur, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Treize députés, contre 28 élus le 1er décembre 2024, et plus de groupe au Sénat, où le parti avait obtenu 12 sièges. Dans l'opposition, il a voté contre le gouvernement Niculescu le 20 octobre 2026. Sa présidente Diana Șoșoacă, ancienne sénatrice AUR exclue du parti en 2021, n'a pu se présenter à aucune des deux dernières élections présidentielles : la Cour constitutionnelle l'a écartée de celle de 2024 en raison de positions jugées anticonstitutionnelles, et le Bureau électoral central a rejeté sa candidature à celle de 2025. Le Parlement européen, où elle siège, a levé son immunité en avril 2026.",
    electoralStatusSource: {
      name: "Chambre des députés de Roumanie — groupe SOS România (législature 2024-2028)",
      url: "https://www.cdep.ro/ords/pls/parlam/structura2015.gp?cam=2&leg=2024&idl=1&idg=5",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Sénat de Roumanie — groupes parlementaires",
        url: "https://www.senat.ro/EnumGrupuri.aspx",
        accessedOn: '2026-12-25',
      },
      {
        name: "OSW — Romania's new government: crisis over, uncertainty ahead",
        url: "https://www.osw.waw.pl/en/publikacje/analyses/2026-10-22/romanias-new-government-crisis-over-uncertainty-ahead",
        accessedOn: '2026-12-25',
      },
      {
        name: "RFE/RL — The Far-Right Firebrand Too Dangerous To Run For Romania's Presidency",
        url: "https://www.rferl.org/a/sosoaca-romania-far-right-presidential-election/33209702.html",
        accessedOn: '2026-09-09',
      },
      {
        name: "Balkan Insight — European Parliament Lifts Romanian Far-Right MEP's Immunity",
        url: "https://balkaninsight.com/2026/04/28/european-parliament-lifts-romanian-far-right-meps-immunity/bi/",
        accessedOn: '2026-09-09',
      },
      {
        name: "Wikipedia — Diana Șoșoacă",
        url: "https://en.wikipedia.org/wiki/Diana_%C8%98o%C8%99oac%C4%83",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Chambre des députés",
        seats: 13,
        totalSeats: 331,
        source: {
          name: "Chambre des députés de Roumanie — groupe SOS România (législature 2024-2028)",
          url: "https://www.cdep.ro/ords/pls/parlam/structura2015.gp?cam=2&leg=2024&idl=1&idg=5",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://sosro.ro',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/sosoacadiana', leader: 'Diana Șoșoacă' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « S.O.S Romǎnia » (Roumanie)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'ECPS — Charting Populist Pathways',
        url: 'https://www.populismstudies.org/charting-populist-pathways-romanian-populisms-journey-to-the-european-parliament/',
        accessedOn: '2026-10-20',
        note: "Le European Center for Populism Studies qualifie les messages de Diana Șoșoacă d'« ultranationalistes, xénophobes et anti-européens », relève une dimension « nativiste » et son appel au « Ro-exit ».",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Camera Deputaților — registre des propositions législatives",
        url: "https://www.cdep.ro/pls/proiecte/upl_pck2015.home",
        unverified: "registre de la Chambre des députés roumaine inaccessible le 2026-10-20",
        note: "Parti d'opposition entré au Parlement fin 2024. Statut à vérifier : le registre de la Chambre des députés roumaine n'a pas pu être consulté le 20 octobre 2026 (accès automatisé refusé).",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2024',
        chamber: 'Chambre des députés',
        level: 'national',
        date: '2024-12-01',
        seats: 28,
        totalSeats: 331,
        votePercent: 7.36,
        source: {
          name: "Wikipedia — 2024 Romanian parliamentary election",
          url: "https://en.wikipedia.org/wiki/2024_Romanian_parliamentary_election",
          accessedOn: '2026-12-25',
          note: "Premiers sièges gagnés par le parti à des élections législatives ; il obtient aussi 12 des 134 sièges pourvus au Sénat.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 2,
        totalSeats: 33,
        votePercent: 5.03,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Roumanie",
          url: 'https://results.elections.europa.eu/en/national-results/romania/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 1,
      totalCountryMeps: 33,
      europeanGroup: "Non-inscrits",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Deux élus en 2024 ; Diana Șoșoacă siège encore pour le parti, que Luis-Vicențiu Lazarus a quitté en octobre 2025.",
      },
    },
    founded: 2021,
    description:
      "Fondé le 23 novembre 2021 par Maricel Viziteu, Gabriel Gib et Adeluța Gib. Diana Șoșoacă, exclue du groupe parlementaire de l'AUR en février 2021, l'a rejoint en mai 2022 et le préside aujourd'hui. Ligne souverainiste et anti-européenne radicale. En 2024, la Cour constitutionnelle roumaine a relevé chez elle « la promotion d'un discours constant, antidémocratique et antisémite ».",
    descriptionSources: [
      {
        name: "Wikipedia — S.O.S. Romania",
        url: "https://en.wikipedia.org/wiki/S.O.S._Romania",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Diana Șoșoacă",
        url: "https://en.wikipedia.org/wiki/Diana_%C8%98o%C8%99oac%C4%83",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'sns',
    name: 'Slovenská národná strana (SNS)',
    countryCode: 'SK',
    positioning: 'National-conservateur, ultra-nationaliste, droite radicale',
    electoralStatus: 'pouvoir',
    electoralStatusDetail:
      "Partenaire de la coalition gouvernementale de Robert Fico (SMER-SD, Hlas-SD, SNS) depuis le 25 octobre 2023. Son président, Andrej Danko, est depuis la même date vice-président du Conseil national, qu'il avait présidé auparavant. Le 30 septembre 2026, le SNS a voté avec l'opposition la révocation du ministre de l'Environnement Tomáš Taraba, élu sur sa liste. Depuis novembre 2026, la coalition est minoritaire, avec 75 sièges sur 150.",
    electoralStatusSource: {
      name: "Wikipedia — Fico's Fourth Cabinet",
      url: "https://en.wikipedia.org/wiki/Fico%27s_Fourth_Cabinet",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — National Council (Slovakia)",
        url: "https://en.wikipedia.org/wiki/National_Council_(Slovakia)",
        accessedOn: '2026-12-25',
      },
    ],
    officialWebsite: 'https://www.sns.sk',
    socialAccounts: [
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Slovenská Národná Strana » (Slovaquie)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'SNS.sk — campagne 2023',
        url: 'https://www.sns.sk/kto-voli-progresivne-slovensko-ten-hlasuje-za-migrantov-na-slovensku/',
        unverified: "la page citée ne contient plus le slogan rapporté (consultée le 2026-10-20)",
        note: "Position migratoire à documenter.",
      },
    },
    actionStatus: {
      tag: 'mesures_concretes',
      source: {
        name: "Slov-Lex — zákon č. 69/2026 Z. z. o medzinárodnej ochrane",
        url: "https://static.slov-lex.sk/pdf/SK/ZZ/2026/69/ZZ_2026_69_20260612.pdf",
        accessedOn: '2026-10-21',
        note: "Membre de la coalition du gouvernement Fico depuis 2023. Ce gouvernement a fait adopter la loi du 14 avril 2026 sur la protection internationale (n° 69/2026, en vigueur depuis le 12 juin 2026), qui remplace la loi sur l'asile, introduit une procédure d'asile à la frontière et met en œuvre la réforme européenne de l'asile.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2023',
        chamber: 'Národná rada (Conseil national)',
        level: 'national',
        date: '2023-09-30',
        seats: 10,
        totalSeats: 150,
        votePercent: 5.6,
        source: {
          name: 'IPU Parline — Slovakia National Council September 2023 Election',
          url: 'https://data.ipu.org/parliament/SK/SK-LC01/election/SK-LC01-E20230930/',
          accessedOn: '2026-09-09',
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-08',
        seats: 0,
        totalSeats: 15,
        votePercent: 1.9,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Slovaquie",
          url: 'https://results.elections.europa.eu/en/national-results/slovakia/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 0,
      totalCountryMeps: 15,
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Aucun élu en 2024, comme en 2019 : le parti est resté sous le seuil de 5 %.",
      },
    },
    founded: 1990,
    description:
      "Fondé en 1990, il se réclame de l'ancien Parti national slovaque. Il a eu des élus dans tous les parlements slovaques depuis 1990, sauf en 2002, 2012 et 2020, et a participé à plusieurs gouvernements de coalition, dont deux précédents gouvernements Fico. Dirigé par Andrej Danko depuis 2012.",
    descriptionSources: [
      {
        name: "Wikipedia — Slovak National Party",
        url: "https://en.wikipedia.org/wiki/Slovak_National_Party",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'republika-sk',
    name: 'Republika',
    countryCode: 'SK',
    positioning: 'National-conservateur, droite radicale',
    electoralStatus: 'extra-parlementaire',
    electoralStatusDetail:
      "Aucun siège au Conseil national : aux élections de septembre 2023, le parti a obtenu 4,75 % des voix, sous le seuil de 5 %. Il compte deux eurodéputés, élus en juin 2024, et ne participe pas au gouvernement de Robert Fico. Le politologue Tomáš Koziak n'exclut pas qu'il devienne partenaire d'une coalition après les prochaines élections.",
    electoralStatusSource: {
      name: "Wikipedia — Republic Movement (Slovakia)",
      url: "https://en.wikipedia.org/wiki/Republic_Movement_(Slovakia)",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Startitup — Republika môže byť vo vláde. Politológ vysvetľuje, prečo rastie a čo by sa od nej mohla učiť opozícia",
        url: "https://www.startitup.sk/republika-moze-byt-vo-vlade-politolog-vysvetluje-preco-rastie-a-co-by-sa-od-nej-mohla-ucit-opozicia/",
        accessedOn: '2026-12-25',
      },
    ],
    officialWebsite: 'https://www.hnutie-republika.sk',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/hnutierepublika' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Republika » (Slovaquie)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste (cas limite) et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: "Wikipedia — Republic Movement",
        url: "https://en.wikipedia.org/wiki/Republic_Movement",
        accessedOn: '2026-10-20',
        note: "Le parti demande l'arrêt de toute immigration illégale, « même contre les institutions de l'UE ». L'emploi du terme « remigration » par ses dirigeants, cité jusqu'ici, n'a pas pu être vérifié : la source précédente est inaccessible.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Národná rada — registre des projets de loi",
        url: "https://www.nrsr.sk/web/?sid=zakony/zakony",
        unverified: "registre du Conseil national slovaque inaccessible le 2026-10-20",
        note: "Aucune participation gouvernementale. Statut à vérifier : le registre du Conseil national slovaque n'a pas pu être consulté le 20 octobre 2026 (accès automatisé refusé).",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2023',
        chamber: 'Národná rada (Conseil national)',
        level: 'national',
        date: '2023-09-30',
        seats: 0,
        totalSeats: 150,
        votePercent: 4.75,
        source: {
          name: 'SITA — Výsledky predčasných volieb na Slovensku 2023',
          url: 'https://sita.sk/vysledky-predcasnych-volieb-na-slovensku-2023-zvoleni-poslanci-a-ucast-online/',
          accessedOn: '2026-09-09',
          note: "Sous le seuil de 5 % requis pour entrer au Parlement.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-08',
        seats: 2,
        totalSeats: 15,
        votePercent: 12.53,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Slovaquie",
          url: 'https://results.elections.europa.eu/en/national-results/slovakia/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 2,
      totalCountryMeps: 15,
      europeanGroup: "Europe des nations souveraines (ESN)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Milan Uhrík, président du parti, et Milan Mazurek, élus en 2024.",
      },
    },
    founded: 2021,
    description:
      "Créé le 9 mars 2021 par d'anciens membres du parti Kotlebovci – Ľudová strana Naše Slovensko (ĽSNS), qui ont repris et renommé un parti existant, Hlas ľudu. Dirigé par Milan Uhrík.",
    descriptionSources: [
      {
        name: "Wikipedia — Republic Movement",
        url: "https://en.wikipedia.org/wiki/Republic_Movement",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'danmarksdemokraterne',
    name: 'Danmarksdemokraterne',
    countryCode: 'DK',
    positioning: 'National-conservateur, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Dix sièges au Folketing depuis les élections législatives du 24 mars 2026, contre quatorze en 2022, où le parti était arrivé cinquième. Dans l'opposition au gouvernement de Mette Frederiksen (sociaux-démocrates, Parti populaire socialiste, Modérés, Parti social-libéral). Sa présidente, Inger Støjberg, dénonce une politique migratoire quasi absente du programme du gouvernement.",
    electoralStatusSource: {
      name: "Wikipédia — Folketinget",
      url: "https://da.wikipedia.org/wiki/Folketinget",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipédia — Folketingsvalget 2022",
        url: "https://da.wikipedia.org/wiki/Folketingsvalget_2022",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — 2026 Danish general election",
        url: "https://en.wikipedia.org/wiki/2026_Danish_general_election",
        accessedOn: '2026-10-21',
      },
      {
        name: "Kristeligt Dagblad — Støjberg skoser regeringen for fraværende udlændingepolitik",
        url: "https://www.kristeligt-dagblad.dk/danmark/stoejberg-skoser-regerings-udlaendingepolitik-et-svigt-af-danmark",
        accessedOn: '2026-09-07',
      },
    ],
    currentSeats: [
      {
        chamber: "Folketing",
        seats: 10,
        totalSeats: 179,
        source: {
          name: "Wikipédia — Folketinget",
          url: "https://da.wikipedia.org/wiki/Folketinget",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://danmarksdemokraterne.dk',
    socialAccounts: [
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Danmarksdemokraterne » (Danemark)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: "Folketinget — B (2025-26) « Om at gennemføre en håndfast hjemsendelsespolitik » (registre officiel, données ouvertes)",
        url: "https://oda.ft.dk/api/Sag(103780)?$format=json",
        accessedOn: '2026-10-20',
        note: "Ses députés ont déposé au Folketing des propositions de résolution pour une politique de retour « ferme », la suppression de l'asile spontané au profit d'un centre d'accueil dans un pays tiers et le durcissement de la naturalisation.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Folketinget — B (2025-26) « Om at gennemføre en håndfast hjemsendelsespolitik » (registre officiel, données ouvertes)",
        url: "https://oda.ft.dk/api/Sag(103780)?$format=json",
        accessedOn: '2026-10-20',
        note: "Depuis 2022, ses députés ont déposé au Folketing plusieurs propositions de résolution sur l'immigration (politique de retour « ferme », suppression de l'asile spontané au profit d'un centre d'accueil dans un pays tiers, durcissement de la naturalisation) ; aucune n'a été adoptée, l'une a fait l'objet d'un rapport de commission et une autre est pendante.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2026',
        chamber: 'Folketing',
        level: 'national',
        date: '2026-03-24',
        seats: 10,
        totalSeats: 179,
        votePercent: 5.75,
        source: {
          name: 'Wikipedia — 2026 Danish general election',
          url: 'https://en.wikipedia.org/wiki/2026_Danish_general_election',
          accessedOn: '2026-09-09',
        },
      },
      {
        label: 'Élections législatives 2022',
        chamber: 'Folketing',
        level: 'national',
        date: '2022-11-01',
        seats: 14,
        totalSeats: 179,
        votePercent: 8.12,
        source: {
          name: "Wikipedia — 2022 Danish general election",
          url: "https://en.wikipedia.org/wiki/2022_Danish_general_election",
          accessedOn: '2026-12-25',
          note: "Premier scrutin du parti, fondé quelques mois plus tôt la même année.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 1,
        totalSeats: 15,
        votePercent: 7.39,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Danemark",
          url: 'https://results.elections.europa.eu/en/national-results/denmark/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élections régionales 2025",
        chamber: "Conseils régionaux (4 régions)",
        level: 'regional',
        date: '2025-11-18',
        seats: 7,
        totalSeats: 134,
        votePercent: 5.4,
        source: {
          name: "Wikipedia — 2025 Danish local elections",
          url: 'https://en.wikipedia.org/wiki/2025_Danish_local_elections',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 1,
      totalCountryMeps: 15,
      europeanGroup: "Conservateurs et réformistes européens (ECR)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Kristoffer Storm, premier élu du parti au Parlement européen.",
      },
    },
    founded: 2022,
    description:
      "Fondé en 2022 par Inger Støjberg, ancienne ministre de l'Immigration et de l'Intégration. Elle avait quitté le parti libéral Venstre le 4 février 2021, après que la majorité des députés de ce parti eut voté sa mise en accusation.",
    descriptionSources: [
      {
        name: "Wikipedia — Denmark Democrats",
        url: "https://en.wikipedia.org/wiki/Denmark_Democrats",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Inger Støjberg",
        url: "https://en.wikipedia.org/wiki/Inger_St%C3%B8jberg",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'dansk-folkeparti',
    name: 'Dansk Folkeparti (DF)',
    countryCode: 'DK',
    positioning: 'National-conservateur, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Aux élections du 24 mars 2026, le parti fait plus que tripler son score (9,1 % des voix contre 2,6 % en 2022) et passe de 5 à 16 sièges. Dans l'opposition au troisième gouvernement de Mette Frederiksen (sociaux-démocrates, Parti populaire socialiste, Modérés, Parti social-libéral).",
    electoralStatusSource: {
      name: "Wikipedia — 2026 Danish general election",
      url: "https://en.wikipedia.org/wiki/2026_Danish_general_election",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — Frederiksen III Cabinet",
        url: "https://en.wikipedia.org/wiki/Frederiksen_III_Cabinet",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Folketing",
        seats: 16,
        totalSeats: 179,
        source: {
          name: "Wikipédia — Folketinget",
          url: "https://da.wikipedia.org/wiki/Folketinget",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://danskfolkeparti.dk',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/MrMesserschmidt', leader: 'Morten Messerschmidt' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Dansk Folkeparti » (Danemark)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'remigration',
      source: {
        name: 'Altinget — Når Dansk Folkeparti taler om remigration, henter de ordene fra kontroversiel højreradikal bevægelse',
        url: 'https://www.altinget.dk/artikel/naar-dansk-folkeparti-taler-om-remigration-henter-de-ordene-fra-kontroversiel-hoejreradikal-bevaegelse',
        accessedOn: '2026-10-20',
        note: "Son président Morten Messerschmidt parle de « remigration » pendant la campagne de 2026, et les publications du parti sur le sujet reprennent le slogan « Remigration nu » (Altinget, tribune du 9 mars 2026). Critère (a) de la méthodologie.",
      },
    },
    actionStatus: {
      tag: 'mesures_concretes',
      source: {
        name: "Folketinget — L 140 (2018-19), loi dite du « changement de paradigme »",
        url: "https://oda.ft.dk/api/Sag(78454)?$format=json",
        accessedOn: '2026-10-20',
        note: "Loi promulguée après son adoption le 21 février 2019. Elle met en œuvre le volet migratoire de l'accord budgétaire pour 2019 conclu le 30 novembre 2018 entre le gouvernement et le DF : titres de séjour des réfugiés délivrés en vue d'un séjour temporaire et retirés dès que possible, plafond pour le regroupement familial des réfugiés. Aucune abrogation n'a été relevée à la date de consultation. Depuis 2022, les propositions de résolution migratoires de ses députés ont toutes été rejetées ou sont devenues caduques, deux restant pendantes.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2026',
        chamber: 'Folketing',
        level: 'national',
        date: '2026-03-24',
        seats: 16,
        totalSeats: 179,
        votePercent: 9.1,
        source: {
          name: 'Wikipedia — 2026 Danish general election',
          url: 'https://en.wikipedia.org/wiki/2026_Danish_general_election',
          accessedOn: '2026-10-21',
          note: 'Le parti fait plus que tripler son nombre de sièges par rapport à 2022.',
        },
      },
      {
        label: 'Élections législatives 2022',
        chamber: 'Folketing',
        level: 'national',
        date: '2022-11-01',
        seats: 5,
        totalSeats: 179,
        votePercent: 2.64,
        source: {
          name: 'Wikipedia — 2022 Danish general election',
          url: 'https://en.wikipedia.org/wiki/2022_Danish_general_election',
          accessedOn: '2026-09-09',
          note: "Recul à 5 sièges, en grande partie au profit du Danmarksdemokraterne, alors nouvellement fondé.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 1,
        totalSeats: 15,
        votePercent: 6.37,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Danemark",
          url: 'https://results.elections.europa.eu/en/national-results/denmark/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
      {
        label: "Élections régionales 2025",
        chamber: "Conseils régionaux (4 régions)",
        level: 'regional',
        date: '2025-11-18',
        seats: 11,
        totalSeats: 134,
        votePercent: 9,
        source: {
          name: "Wikipedia — 2025 Danish local elections",
          url: 'https://en.wikipedia.org/wiki/2025_Danish_local_elections',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 1,
      totalCountryMeps: 15,
      europeanGroup: "Patriotes pour l'Europe (PfE)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Majbritt Birkholm, depuis le 16 avril 2026 : elle remplace Anders Vistisen, élu au Folketing.",
      },
    },
    founded: 1995,
    description:
      "Fondé en 1995 par Pia Kjærsgaard, dissidente du Parti du progrès. Il n'a jamais participé à un gouvernement, mais a apporté son soutien parlementaire à ceux de Venstre et des conservateurs de 2001 à 2011, puis à ceux de Lars Løkke Rasmussen jusqu'en 2019, en échange notamment de règles d'immigration plus strictes. Dirigé par Morten Messerschmidt depuis janvier 2022.",
    descriptionSources: [
      {
        name: "Wikipedia — Danish People's Party",
        url: "https://en.wikipedia.org/wiki/Danish_People's_Party",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'borgernes-parti',
    name: 'Borgernes Parti (Lars Boje Mathiesen)',
    countryCode: 'DK',
    positioning: 'National-conservateur, libertarien, extrême droite',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Quatre élus lors de sa toute première élection, celle du 24 mars 2026 (2,1% des voix). Trois des quatre députés (Jacob Harris, Nadia Natalie Isaksen, Emilie Schytte) sont devenus non-inscrits dès mai 2026 à la suite de dissensions internes, ne laissant que le président-fondateur Lars Boje Mathiesen comme unique élu du parti au Folketing.",
    electoralStatusSource: {
      name: "Wikipédia — Folketinget",
      url: "https://da.wikipedia.org/wiki/Folketinget",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "TV 2 — Borgernes Parti kommer i Folketinget",
        url: "https://nyheder.tv2.dk/politik/2026-03-24-borgernes-parti-kommer-i-folketinget",
        accessedOn: '2026-09-10',
      },
    ],
    currentSeats: [
      {
        chamber: "Folketing",
        seats: 1,
        totalSeats: 179,
        source: {
          name: "Wikipédia — Folketinget",
          url: "https://da.wikipedia.org/wiki/Folketinget",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://borgernesparti.dk',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/borgernesparti' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Borgernes Parti » (Danemark)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'Politpro — Borgernes Parti',
        url: 'https://politpro.eu/en/denmark/political-parties/borgernes-parti',
        accessedOn: '2026-10-20',
        note: "Décrit comme combinant une politique d'immigration stricte et une politique « robuste » d'expulsion et de protection des frontières. L'appel à la « remigration » attribué jusqu'ici à son programme n'a été retrouvé dans aucune source.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Folketinget — B (2024-25) « Om at fjerne udgifterne til ikkevestlige udlændinge og efterkommere » (registre officiel, données ouvertes)",
        url: "https://oda.ft.dk/api/Sag(101135)?$format=json",
        accessedOn: '2026-10-20',
        note: "Parti entré au Parlement en mars 2026. Sa seule proposition sur l'immigration, une résolution de Lars Boje Mathiesen visant à supprimer les dépenses publiques liées aux immigrés non occidentaux et à leurs descendants (session 2024-25), a été rejetée.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2026',
        chamber: 'Folketing',
        level: 'national',
        date: '2026-03-24',
        seats: 4,
        totalSeats: 179,
        votePercent: 2.1,
        source: {
          name: 'TV 2',
          url: 'https://nyheder.tv2.dk/politik/2026-03-24-borgernes-parti-kommer-i-folketinget',
          accessedOn: '2026-09-10',
          note: "Première élection du parti, fondé un an et demi plus tôt seulement.",
        },
      },
    ],
    founded: 2024,
    description:
      "Fondé le 28 août 2024 par Lars Boje Mathiesen. Élu à la tête de Nye Borgerlige en février 2023, il en avait été exclu trente jours plus tard.",
    descriptionSources: [
      {
        name: "Wikipedia — Citizens' Party (Denmark)",
        url: "https://en.wikipedia.org/wiki/Citizens'_Party_(Denmark)",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — New Right (Denmark)",
        url: "https://en.wikipedia.org/wiki/New_Right_(Denmark)",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'one-nation',
    name: "Pauline Hanson's One Nation",
    countryCode: 'AU',
    positioning: 'National-populiste, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Sept parlementaires fédéraux. Au Sénat, cinq sièges sur 76 : quatre issus des élections de 2022 et 2025, dont celui de Pauline Hanson, et celui de Leah Blyth, sénatrice venue du Parti libéral en novembre 2026. À la Chambre des représentants, deux députés : Barnaby Joyce, ancien vice-Premier ministre, passé des Nationals à One Nation le 8 décembre 2025, et David Farley, vainqueur de l'élection partielle de Farrer le 9 mai 2026, premier député élu sous l'étiquette du parti à la chambre basse. En 2026, le parti a aussi devancé les Libéraux en voix en Australie-Méridionale (21 mars), une première dans cet État, puis gagné deux sièges à l'Assemblée législative et neuf au Conseil législatif du Victoria (28 novembre). Il reste dans l'opposition au gouvernement travailliste d'Anthony Albanese.",
    electoralStatusSource: {
      name: "Parlement australien — composition du Sénat",
      url: "https://www.aph.gov.au/Senators_and_Members/Senators/Senate_composition",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — Barnaby Joyce",
        url: "https://en.wikipedia.org/wiki/Barnaby_Joyce",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Leah Blyth",
        url: "https://en.wikipedia.org/wiki/Leah_Blyth",
        accessedOn: '2026-12-25',
      },
      {
        name: "The Conversation — Labor easily wins South Australian election with One Nation beating Liberals into second",
        url: "https://theconversation.com/labor-easily-wins-south-australian-election-with-one-nation-beating-liberals-into-second-on-primary-votes-278423",
        accessedOn: '2026-09-10',
      },
    ],
    currentSeats: [
      {
        chamber: "Chambre des représentants",
        seats: 2,
        totalSeats: 150,
        source: {
          name: "Wikipedia — Barnaby Joyce",
          url: "https://en.wikipedia.org/wiki/Barnaby_Joyce",
          accessedOn: '2026-12-25',
        },
      },
      {
        chamber: "Sénat australien",
        seats: 5,
        totalSeats: 76,
        source: {
          name: "Parlement australien — composition du Sénat",
          url: "https://www.aph.gov.au/Senators_and_Members/Senators/Senate_composition",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://www.onenation.org.au',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/PaulineHansonOz', leader: 'Pauline Hanson' },
    ],
    classificationSource: {
      name: "ParlGov 2024 (Döring & Manow) — entrée « One Nation Party » (ID 386), Australie",
      url: 'https://parlgov.fly.dev/data/parties/aus/386/',
      accessedOn: '2026-10-20',
      note: "Classé dans la famille « Right-wing » par ParlGov. The PopuList, limitée à l'Europe, ne code pas ce parti.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'Build a Ballot',
        url: 'https://www.buildaballot.org.au/party-info/one-nation-policies',
        accessedOn: '2026-10-20',
        note: "Le parti veut réduire nettement l'immigration : plafond de 130 000 visas permanents et temporaires par an, retrait de l'Australie de la Convention de l'ONU relative au statut des réfugiés.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Parlement australien — Bills and Legislation",
        url: "https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation",
        unverified: "registre des projets de loi du Parlement australien inaccessible le 2026-10-20",
        note: "Parti minoritaire d'opposition (5 sièges sur 76 au Sénat, 2 sur 150 à la Chambre des représentants). Statut à vérifier : le registre des projets de loi du Parlement australien n'a pas pu être consulté le 20 octobre 2026 (accès automatisé refusé).",
      },
    },
    electoralHistory: [
      {
        label: "Élection générale du Victoria 2026",
        chamber: "Assemblée législative du Victoria",
        level: 'regional',
        date: '2026-11-28',
        seats: 2,
        totalSeats: 88,
        votePercent: 20.47,
        source: {
          name: "Wikipedia — 2026 Victorian state election",
          url: "https://en.wikipedia.org/wiki/2026_Victorian_state_election",
          accessedOn: '2026-12-25',
          note: "Élus à Eureka (Paul Ballinger) et à Lara (Steven Spyros). Le parti obtient aussi 9 des 40 sièges du Conseil législatif, avec 21,06 % des voix.",
        },
      },
      {
        label: 'Élection partielle fédérale de Farrer 2026',
        chamber: 'Chambre des représentants',
        level: 'national',
        date: '2026-05-09',
        seats: 1,
        totalSeats: 150,
        seatsContested: 1,
        votePercent: 39.5,
        source: {
          name: "Wikipedia — 2026 Farrer by-election",
          url: "https://en.wikipedia.org/wiki/2026_Farrer_by-election",
          accessedOn: '2026-12-25',
          note: "David Farley élu avec 57,5% des voix après répartition des préférences (« two-candidate preferred ») — première élection directe d'un député One Nation à la chambre basse fédérale ; les précédents élus de ce parti y étaient arrivés par défection.",
        },
      },
      {
        label: "Élection générale d'Australie-Méridionale 2026",
        chamber: "House of Assembly d'Australie-Méridionale",
        level: 'regional',
        date: '2026-03-21',
        seats: 4,
        totalSeats: 47,
        votePercent: 22.9,
        source: {
          name: 'The Conversation',
          url: 'https://theconversation.com/labor-easily-wins-south-australian-election-with-one-nation-beating-liberals-into-second-on-primary-votes-278423',
          accessedOn: '2026-09-10',
          note: "Meilleur résultat du parti à une élection d'État ou fédérale depuis 1998 (Queensland). Le parti obtient aussi 3 sièges au Conseil législatif (chambre haute) et devance les Libéraux en voix, une première dans cet État.",
        },
      },
      {
        label: 'Élections fédérales 2025',
        chamber: 'Sénat australien',
        level: 'national',
        date: '2025-05-03',
        seats: 3,
        totalSeats: 76,
        seatsContested: 40,
        votePercent: 5.67,
        source: {
          name: "Wikipedia — 2025 Australian Senate election",
          url: "https://en.wikipedia.org/wiki/2025_Australian_Senate_election",
          accessedOn: '2026-12-25',
          note: "Élus : Malcolm Roberts (Queensland), Warwick Stacey (Nouvelle-Galles du Sud) et Tyron Whitten (Australie-Occidentale). Avec Pauline Hanson, dont le siège n'était pas en jeu, le parti passe de deux à quatre sénateurs.",
        },
      },
      {
        label: 'Élections fédérales 2022',
        chamber: 'Sénat australien',
        level: 'national',
        date: '2022-05-21',
        seats: 1,
        totalSeats: 76,
        seatsContested: 40,
        votePercent: 4.29,
        source: {
          name: "Wikipedia — 2022 Australian Senate election",
          url: "https://en.wikipedia.org/wiki/2022_Australian_Senate_election",
          accessedOn: '2026-12-25',
          note: "Pauline Hanson réélue dans le Queensland. Avec le siège qui n'était pas en jeu, le parti garde deux sénateurs.",
        },
      },
    ],
    localImplantation: {
      summary:
        "Représenté dans plusieurs parlements d'État : 7 des 465 sièges des chambres basses et 14 des 156 sièges des chambres hautes des États et territoires. En 2026, le parti gagne 4 sièges à la House of Assembly d'Australie-Méridionale (21 mars), puis 2 à l'Assemblée législative et 9 au Conseil législatif du Victoria (28 novembre). Il était arrivé deuxième en voix, avec 24,5 %, à l'élection partielle de Nepean (Victoria, 2 mai 2026).",
      source: {
        name: "Wikipedia — One Nation",
        url: "https://en.wikipedia.org/wiki/One_Nation",
        accessedOn: '2026-12-25',
      },
      moreSources: [
        {
          name: "Wikipedia — 2026 Victorian state election",
          url: "https://en.wikipedia.org/wiki/2026_Victorian_state_election",
          accessedOn: '2026-12-25',
        },
        {
          name: "Wikipedia — 2026 Nepean state by-election",
          url: "https://en.wikipedia.org/wiki/2026_Nepean_state_by-election",
          accessedOn: '2026-12-25',
        },
      ],
    },
    founded: 1997,
    description:
      "Fondé en avril 1997 par Pauline Hanson, élue députée indépendante en 1996 après avoir perdu l'investiture du Parti libéral pendant la campagne. Absente du parti entre 2002 et 2013, elle le dirige de nouveau depuis novembre 2014.",
    descriptionSources: [
      {
        name: "Wikipedia — One Nation",
        url: "https://en.wikipedia.org/wiki/One_Nation",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Pauline Hanson",
        url: "https://en.wikipedia.org/wiki/Pauline_Hanson",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'ppc',
    name: 'Parti populaire du Canada (PPC)',
    countryCode: 'CA',
    positioning: 'National-populiste, droite radicale',
    electoralStatus: 'extra-parlementaire',
    electoralStatusDetail:
      "Aucun député élu à la Chambre des communes. Pire résultat électoral de son histoire aux élections fédérales de 2025, avec moins de 1% des voix (contre près de 5% en 2021).",
    electoralStatusSource: {
      name: "Wikipedia — People's Party of Canada",
      url: "https://en.wikipedia.org/wiki/People%27s_Party_of_Canada",
      accessedOn: '2026-12-25',
    },
    officialWebsite: 'https://www.peoplespartyofcanada.ca',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/peoplespca' },
    ],
    classificationSource: {
      name: "ParlGov 2024 (Döring & Manow) — entrée « People's Party of Canada » (ID 2791), Canada",
      url: 'https://parlgov.fly.dev/data/parties/can/2791/',
      accessedOn: '2026-10-20',
      note: "Classé dans la famille « Right-wing » par ParlGov. The PopuList, limitée à l'Europe, ne code pas ce parti.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'Impunity Observer',
        url: 'https://impunityobserver.com/2025/04/02/maxime-bernier-only-the-peoples-party-sides-with-canadians-on-immigration/',
        unverified: "la source citée, une tribune, ne contient pas les engagements rapportés",
        note: "Engagements migratoires à documenter.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: 'CBC News',
        url: 'https://www.cbc.ca/news/politics/maxime-bernier-ppc-campaign-launch-1.7492181',
        unverified: "article de CBC inaccessible le 2026-10-20",
        note: "Aucun élu à la Chambre des communes : aucun texte déposé au niveau fédéral à ce jour.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections fédérales 2025',
        chamber: 'Chambre des communes',
        level: 'national',
        date: '2025-04-28',
        seats: 0,
        totalSeats: 343,
        votePercent: 0.7,
        source: {
          name: "CBC News — With less than 1% of the vote, does the PPC have a future?",
          url: 'https://www.cbc.ca/news/politics/peoples-party-of-canada-ppc-maxime-bernier-election-2025-1.7523653',
          accessedOn: '2026-09-09',
          note: 'Plus faible résultat du parti ; Maxime Bernier arrive quatrième dans sa propre circonscription.',
        },
      },
      {
        label: 'Élections fédérales 2021',
        chamber: 'Chambre des communes',
        level: 'national',
        date: '2021-09-20',
        seats: 0,
        totalSeats: 338,
        votePercent: 4.94,
        source: {
          name: "Wikipedia — 2021 Canadian federal election",
          url: 'https://en.wikipedia.org/wiki/2021_Canadian_federal_election',
          accessedOn: '2026-09-15',
          note: "Près de 5% des voix sans obtenir le moindre siège, effet du scrutin uninominal à un tour.",
        },
      },
    ],
    founded: 2018,
    description:
      "Fondé en 2018 par Maxime Bernier, ancien député conservateur, après sa défaite à la direction du Parti conservateur du Canada. Bernier en est le chef depuis la fondation.",
    descriptionSources: [
      {
        name: "Wikipedia — People's Party of Canada",
        url: "https://en.wikipedia.org/wiki/People's_Party_of_Canada",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'domovinski-pokret',
    name: 'Domovinski pokret (Mouvement de la patrie)',
    countryCode: 'HR',
    positioning: 'National-conservateur, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Dans l'opposition depuis le 16 décembre 2026 : son président, Ivan Penava, a annoncé ce jour-là la sortie du gouvernement d'Andrej Plenković (HDZ), dont le parti était partenaire depuis mai 2024, après le renvoi du ministre David Vlajčić. Le parti s'est divisé : son groupe au Sabor est passé de huit à six membres, et le député Josip Dabro reste dans la majorité.",
    electoralStatusSource: {
      name: "Index.hr — Penava: Izlazimo iz vlade",
      url: "https://www.index.hr/clanak.aspx?id=2869525",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Index.hr — Zanimljivo glasanje u Saboru uoči raspada koalicije",
        url: "https://www.index.hr/clanak.aspx?id=2869393",
        accessedOn: '2026-12-25',
      },
      {
        name: "tportal — Josip Dabro ostaje uz Plenkovića: 'Ja ne mogu izgubiti fotelju'",
        url: "https://tportal.hr/vijesti/clanak/josip-dabro-ostaje-uz-plenkovica-ja-ne-mogu-izgubiti-fotelju-20261222",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Cabinet of Andrej Plenković III",
        url: "https://en.wikipedia.org/wiki/Cabinet_of_Andrej_Plenkovi%C4%87_III",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Sabor",
        seats: 6,
        totalSeats: 151,
        source: {
          name: "Parlement croate — groupe du Domovinski pokret (11e législature)",
          url: "https://www.sabor.hr/hr/zastupnici/klubovi-zastupnika/klub-zastupnika-domovinskog-pokreta-11-saziv",
          accessedOn: '2026-12-25',
          note: "Six membres, dont un indépendant, contre 14 élus en avril 2024.",
        },
      },
    ],
    officialWebsite: 'https://dp.hr',
    socialAccounts: [
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Domovinski Pokret » (Croatie)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: "Index.hr — Otvoreno o stranim radnicima",
        url: "https://www.index.hr/amp/vijesti/clanak/otvoreno-o-stranim-radnicima-hdzovac-mi-znamo-sve-o-tim-ljudima/2609577.aspx",
        accessedOn: '2026-10-20',
        note: "Le député DP Ivica Kukavica a déclaré que le parti ferait « tout » pour que, « sous couvert du besoin de travailleurs étrangers », il n'y ait pas de « remplacement de la population » (Index.hr, 24 octobre 2024).",
      },
    },
    actionStatus: {
      tag: 'mesures_concretes',
      source: {
        name: "TEB — Zakon o izmjenama i dopunama Zakona o strancima (NN 55/26)",
        url: "https://teb.hr/novosti/2026/zakon-o-izmjenama-i-dopunama-zakona-o-strancima/",
        accessedOn: '2026-10-21',
        note: "Partenaire du HDZ au gouvernement de mai 2024 à décembre 2026. La modification de la loi sur les étrangers adoptée en mai 2026 (Narodne novine 55/26) est en vigueur depuis le 4 juin 2026 ; elle impose à certains travailleurs étrangers un examen de croate et d'alphabet latin de niveau A1.1, exigible à partir du 4 juin 2027.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2024',
        chamber: 'Sabor',
        level: 'national',
        date: '2024-04-17',
        seats: 14,
        totalSeats: 151,
        votePercent: 9.56,
        source: {
          name: 'IPU Parline — Croatia Croatian Parliament April 2024 Election',
          url: 'https://data.ipu.org/parliament/HR/HR-LC01/election/HR-LC01-E20240417/',
          accessedOn: '2026-09-09',
          note: "Résultat de la coalition menée par Domovinski pokret ; le parti a rejoint la coalition gouvernementale avec le HDZ le mois suivant.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 1,
        totalSeats: 12,
        votePercent: 8.82,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Croatie",
          url: 'https://results.elections.europa.eu/en/national-results/croatia/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 0,
      totalCountryMeps: 12,
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Un élu en 2024, Stephen Nikola Bartulica, qui siège désormais pour DOMiNO au groupe des Conservateurs et réformistes européens (ECR).",
      },
    },
    localImplantation: {
      summary:
        "Le parti a perdu la mairie de Vukovar, que dirigeait son président Ivan Penava depuis 2014 : au second tour des élections locales, le 1er juin 2025, son candidat Domagoj Bilić, soutenu aussi par le HDZ, a été battu de 184 voix par Marijan Pavliček (Hrvatski suverenisti).",
      source: {
        name: "HRT — Vukovar: Pobijedio Marijan Pavliček, DP izgubio glavnu utvrdu",
        url: "https://vijesti.hrt.hr/hrvatska/domovinski-pokret-izgubio-vukovar-pobijedio-suverenist-m-pavlicek-12184051",
        accessedOn: '2026-12-25',
      },
    },
    founded: 2020,
    description:
      "Fondé en 2020 par Miroslav Škoro, aujourd'hui dirigé par Ivan Penava. Partenaire de coalition du HDZ de mai 2024 à décembre 2026. A perdu en 2025 la mairie de Vukovar, que dirigeait Ivan Penava.",
    descriptionSources: [
      {
        name: "Wikipedia — Homeland Movement (Croatia)",
        url: "https://en.wikipedia.org/wiki/Homeland_Movement_(Croatia)",
        accessedOn: '2026-12-25',
      },
      {
        name: "Index.hr — Penava: Izlazimo iz vlade",
        url: "https://www.index.hr/clanak.aspx?id=2869525",
        accessedOn: '2026-12-25',
      },
      {
        name: "HRT — Vukovar: Pobijedio Marijan Pavliček, DP izgubio glavnu utvrdu",
        url: "https://vijesti.hrt.hr/hrvatska/domovinski-pokret-izgubio-vukovar-pobijedio-suverenist-m-pavlicek-12184051",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'hrvatski-suverenisti',
    name: 'Hrvatski suverenisti (Souverainistes croates)',
    countryCode: 'HR',
    positioning: 'National-conservateur, droite radicale à extrême droite',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Un siège au Sabor, celui de Martin Kordić, dans un groupe commun avec DOMiNO ; le parti en avait obtenu deux en 2024, en coalition avec Most (8,02 %). Au niveau local, son président Marijan Pavliček a remporté la mairie de Vukovar le 1er juin 2025, avec 184 voix d'avance sur Domagoj Bilić, candidat de Domovinski pokret et du HDZ. La ville était dirigée depuis 2014 par Ivan Penava (Domovinski pokret).",
    electoralStatusSource: {
      name: "Parlement croate — groupe Dom i nacionalno okupljanje et Hrvatski suverenisti (11e législature)",
      url: "https://www.sabor.hr/hr/zastupnici/klubovi-zastupnika/klub-zastupnika-dom-i-nacionalno-okupljanje-i-hrvatski-suverenisti-11",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "HRT — Vukovar: Pobijedio Marijan Pavliček, DP izgubio glavnu utvrdu",
        url: "https://vijesti.hrt.hr/hrvatska/domovinski-pokret-izgubio-vukovar-pobijedio-suverenist-m-pavlicek-12184051",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Ivan Penava",
        url: "https://en.wikipedia.org/wiki/Ivan_Penava",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Sabor",
        seats: 1,
        totalSeats: 151,
        source: {
          name: "Parlement croate — groupe Dom i nacionalno okupljanje et Hrvatski suverenisti (11e législature)",
          url: "https://www.sabor.hr/hr/zastupnici/klubovi-zastupnika/klub-zastupnika-dom-i-nacionalno-okupljanje-i-hrvatski-suverenisti-11",
          accessedOn: '2026-12-25',
          note: "Martin Kordić, dans un groupe commun de quatre membres avec DOMiNO.",
        },
      },
    ],
    officialWebsite: 'https://suverenisti.hr',
    socialAccounts: [
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Hrvatski Suverenisti » (Croatie)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'Wikipedia — Croatian Sovereignists',
        url: 'https://en.wikipedia.org/wiki/Croatian_Sovereignists',
        unverified: "la source citée (Wikipédia) ne décrit pas de position migratoire",
        note: "Parti conservateur et chrétien, classé de droite à extrême droite ; position migratoire à documenter.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Sabor — registre e-doc des actes",
        url: "https://edoc.sabor.hr/Akti.aspx",
        unverified: "registre e-doc du Sabor non exploitable (recherche par formulaire) le 2026-10-20",
        note: "Parti d'opposition minoritaire au niveau national (1 siège). Statut à vérifier : le registre e-doc du Sabor, qui ne s'interroge que par formulaire, n'a pas pu être exploité le 20 octobre 2026.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2024',
        chamber: 'Sabor',
        level: 'national',
        date: '2024-04-17',
        seats: 2,
        totalSeats: 151,
        votePercent: 8.02,
        source: {
          name: 'Wikipedia — Croatian Sovereignists',
          url: 'https://en.wikipedia.org/wiki/Croatian_Sovereignists',
          accessedOn: '2026-09-10',
          note: "Résultat obtenu en coalition électorale avec Most (Le Pont).",
        },
      },
      {
        label: 'Élections législatives 2020',
        chamber: 'Sabor',
        level: 'national',
        date: '2020-07-05',
        seats: 4,
        totalSeats: 151,
        votePercent: 10.89,
        source: {
          name: 'Wikipedia — Croatian Sovereignists',
          url: 'https://en.wikipedia.org/wiki/Croatian_Sovereignists',
          accessedOn: '2026-09-10',
          note: "Résultat obtenu en coalition électorale menée par Domovinski pokret, dont le parti n'était alors qu'une composante.",
        },
      },
    ],
    europeanRepresentation: {
      meps: 0,
      totalCountryMeps: 12,
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Un élu en 2019, avant la fusion qui a créé le parti ; aucun en 2024.",
      },
    },
    localImplantation: {
      summary:
        "Détient depuis juin 2025 la mairie de Vukovar (Marijan Pavliček), ville symbole de la mémoire nationale croate, prise à Domovinski pokret.",
      source: {
        name: 'Nacional.hr',
        url: 'https://www.nacional.hr/primopredaja-pavlicek-postao-gradonacelnik-vukovara-penava-ovdje-stvari-nisu-jednostavne/',
        accessedOn: '2026-09-10',
      },
    },
    founded: 2019,
    description:
      "Fondé le 10 novembre 2019 par fusion du Parti conservateur croate, de Hrast et de la Génération du renouveau. Dirigé par Marijan Pavliček, maire de Vukovar depuis 2025.",
    descriptionSources: [
      {
        name: "Wikipedia — Croatian Sovereignists",
        url: "https://en.wikipedia.org/wiki/Croatian_Sovereignists",
        accessedOn: '2026-12-25',
      },
      {
        name: "HRT — Vukovar: Pobijedio Marijan Pavliček, DP izgubio glavnu utvrdu",
        url: "https://vijesti.hrt.hr/hrvatska/domovinski-pokret-izgubio-vukovar-pobijedio-suverenist-m-pavlicek-12184051",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'sds-slovenija',
    name: 'Slovenska demokratska stranka (SDS)',
    countryCode: 'SI',
    positioning: 'National-conservateur, droite radicale',
    electoralStatus: 'pouvoir',
    electoralStatusDetail:
      "Aux élections législatives du 22 mars 2026, le SDS arrive deuxième de très peu (28 sièges, 27,88 % des voix) derrière le mouvement Svoboda de Robert Golob (29 sièges, 28,66 %). N'ayant pas réussi à former de gouvernement, Svoboda cède la place : Janez Janša est élu Premier ministre le 22 mai 2026 par l'Assemblée nationale (51 voix), à la tête d'une coalition SDS-Demokrati-NSi-SLS-Fokus (2026-2030). Son équipe ministérielle a été confirmée le 4 juin 2026. La coalition, qui détient 44 sièges sur 90, dépend d'un soutien extérieur, notamment celui du parti Resni.ca.",
    electoralStatusSource: {
      name: "Wikipedia — 16th Government of Slovenia",
      url: "https://en.wikipedia.org/wiki/16th_Government_of_Slovenia",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — 2026 Slovenian parliamentary election",
        url: "https://en.wikipedia.org/wiki/2026_Slovenian_parliamentary_election",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Assemblée nationale (Državni zbor)",
        seats: 29,
        totalSeats: 90,
        source: {
          name: "Wikipedia — National Assembly (Slovenia)",
          url: "https://en.wikipedia.org/wiki/National_Assembly_(Slovenia)",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://www.sds.si',
    socialAccounts: [
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Slovenska Demokratska Stranka » (Slovénie)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste depuis 2000 et d'extrême droite depuis 2015. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: "24ur.com — Mahnič bi imel « slovensko ICE »",
        url: "https://www.24ur.com/novice/slovenija/golob-dotok-ilegalnih-migrantov-je-minimalen-mahnic-bi-ustanovil-urad-za-deportacije.html",
        accessedOn: '2026-10-20',
        note: "Le député SDS Žan Mahnič a annoncé le 3 février 2026 la création d'un « bureau des déportations ».",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "24ur.com",
        url: 'https://www.24ur.com/novice/slovenija/golob-dotok-ilegalnih-migrantov-je-minimalen-mahnic-bi-ustanovil-urad-za-deportacije.html',
        accessedOn: '2026-10-20',
        note: "Statut à revérifier. Le « bureau des déportations » annoncé par le député SDS Žan Mahnič n'est pas un texte adopté, et l'adoption d'une loi migratoire par le gouvernement Janša n'a pas pu être établie à la date de consultation.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2026',
        chamber: 'Assemblée nationale (Državni zbor)',
        level: 'national',
        date: '2026-03-22',
        seats: 28,
        totalSeats: 90,
        votePercent: 27.88,
        source: {
          name: "Wikipedia — 2026 Slovenian parliamentary election",
          url: "https://en.wikipedia.org/wiki/2026_Slovenian_parliamentary_election",
          accessedOn: '2026-12-25',
        },
      },
      {
        label: 'Élections législatives 2022',
        chamber: 'Assemblée nationale (Državni zbor)',
        level: 'national',
        date: '2022-04-24',
        seats: 27,
        totalSeats: 90,
        votePercent: 23.48,
        source: {
          name: 'Wikipedia — 2022 Slovenian parliamentary election',
          url: 'https://en.wikipedia.org/wiki/2022_Slovenian_parliamentary_election',
          accessedOn: '2026-09-09',
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 4,
        totalSeats: 9,
        votePercent: 30.59,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Slovénie",
          url: 'https://results.elections.europa.eu/en/national-results/slovenia/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 4,
      totalCountryMeps: 9,
      europeanGroup: "Parti populaire européen (PPE, 3 élus) et Patriotes pour l'Europe (PfE, 1 élu)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Branko Grims a quitté le groupe PPE en juillet 2026 et siège depuis le 17 novembre avec les Patriotes pour l'Europe.",
      },
    },
    founded: 1989,
    description:
      "Fondé en février 1989 sous le nom d'Union sociale-démocrate de Slovénie, devenu la même année Parti social-démocrate de Slovénie. Son évolution vers la droite a abouti en 2003 au nom actuel, Parti démocrate slovène. Dirigé par Janez Janša depuis 1993, Premier ministre à quatre reprises (2004-2008, 2012-2013, 2020-2022, depuis 2026).",
    descriptionSources: [
      {
        name: "Wikipedia — Slovenian Democratic Party",
        url: "https://en.wikipedia.org/wiki/Slovenian_Democratic_Party",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'vazrazhdane',
    name: 'Възраждане (Renaissance / Vazrazhdane)',
    countryCode: 'BG',
    positioning: 'National-populiste, pro-russe, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Recul électoral marqué aux élections législatives du 19 avril 2026 : 12 sièges (4,19 % des voix), contre 33 sièges à la précédente élection d'octobre 2024, où le parti était la troisième force politique du pays. Reste dans l'opposition, n'ayant jamais participé à un gouvernement.",
    electoralStatusSource: {
      name: "Wikipedia — 2026 Bulgarian parliamentary election",
      url: "https://en.wikipedia.org/wiki/2026_Bulgarian_parliamentary_election",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — Revival (Bulgaria)",
        url: "https://en.wikipedia.org/wiki/Revival_(Bulgaria)",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Assemblée nationale (Narodno sabranie)",
        seats: 12,
        totalSeats: 240,
        source: {
          name: "Assemblée nationale de Bulgarie — groupes parlementaires, données ouvertes",
          url: "https://www.parliament.bg/api/v1/coll-list-ns/bg",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://vazrazhdane.bg',
    socialAccounts: [
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Vazrazhdane » (Bulgarie)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'Novinite.com',
        url: 'https://www.novinite.com/articles/223323/Vazrazhdane+Party+Leader+Urges+Bulgaria+to+Refrain+from+Signing+EU+Migration+Pact',
        accessedOn: '2026-10-20',
        note: "Son président Kostadin Kostadinov s'oppose à l'adoption du pacte européen sur la migration et l'asile, qui risquerait selon lui de « transformer le pays en vaste camp de réfugiés » pour des migrants en route vers l'Autriche et l'Allemagne (3 janvier 2024).",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Народно събрание — registre des projets de loi de la 52e Assemblée nationale",
        url: "https://www.parliament.bg/bg/bills",
        accessedOn: '2026-10-20',
        note: "Parti d'opposition n'ayant jamais participé à un gouvernement. Aucun projet de loi sur les étrangers n'a été déposé par ses députés depuis l'élection de l'Assemblée en 2026 (les deux textes de juillet 2026 viennent du gouvernement et de PP-DB). Le parti a en revanche fait adopter le 7 août 2024 un amendement à la loi sur l'éducation, sans rapport avec l'immigration (RFE/RL : https://www.rferl.org/a/bulgaria-lgbt-sexual-orientation-amendment-schools/33069623.html).",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2026',
        chamber: 'Assemblée nationale (Narodno sabranie)',
        level: 'national',
        date: '2026-04-19',
        seats: 12,
        totalSeats: 240,
        votePercent: 4.19,
        source: {
          name: 'Wikipedia — 2026 Bulgarian parliamentary election',
          url: 'https://en.wikipedia.org/wiki/2026_Bulgarian_parliamentary_election',
          accessedOn: '2026-09-09',
        },
      },
      {
        label: 'Élections législatives précédentes',
        chamber: 'Assemblée nationale (Narodno sabranie)',
        level: 'national',
        date: '2024-10-27',
        seats: 33,
        totalSeats: 240,
        votePercent: 12.92,
        source: {
          name: 'Wikipedia — October 2024 Bulgarian parliamentary election',
          url: 'https://en.wikipedia.org/wiki/October_2024_Bulgarian_parliamentary_election',
          accessedOn: '2026-12-25',
          note: "Troisième force politique du pays. Les 35 sièges annoncés après le vote ont été ramenés à 33 par le nouveau calcul ordonné par la Cour constitutionnelle en février 2025.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 3,
        totalSeats: 17,
        votePercent: 13.98,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Bulgarie",
          url: 'https://results.elections.europa.eu/en/national-results/bulgaria/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 3,
      totalCountryMeps: 17,
      europeanGroup: "Europe des nations souveraines (ESN)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
      },
    },
    founded: 2014,
    description:
      "Fondé en 2014 par Kostadin Kostadinov, historien et auteur, qui en est resté le président. Ligne nationaliste, pro-russe et anti-UE.",
    descriptionSources: [
      {
        name: "Wikipedia — Revival (Bulgaria)",
        url: "https://en.wikipedia.org/wiki/Revival_(Bulgaria)",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Kostadin Kostadinov",
        url: "https://en.wikipedia.org/wiki/Kostadin_Kostadinov",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'nz-first',
    name: 'New Zealand First',
    countryCode: 'NZ',
    positioning: 'National-populiste, droite radicale',
    electoralStatus: 'pouvoir',
    electoralStatusDetail:
      "Partenaire du National Party et d'ACT au gouvernement depuis les élections d'octobre 2023 ; Winston Peters, chef du parti, a occupé le poste de vice-Premier ministre. Aux élections du 7 novembre 2026, le parti passe de 8 à 12 sièges (9,60 % des voix) ; la coalition sortante obtient 65 sièges sur 130, un de moins que la majorité. Au 24 décembre 2026, aucun gouvernement n'était formé : le cabinet sortant expédie les affaires courantes et les négociations reprennent le 27 décembre.",
    electoralStatusSource: {
      name: "1News — No govt by Xmas: Luxon, Seymour say 'important', 'difficult' issues remain",
      url: "https://www.1news.co.nz/2026/12/24/no-govt-by-xmas-luxon-seymour-say-important-difficult-issues-remain/",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — 2026 New Zealand general election",
        url: "https://en.wikipedia.org/wiki/2026_New_Zealand_general_election",
        accessedOn: '2026-12-01',
      },
    ],
    officialWebsite: 'https://www.nzfirst.nz',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/nzfirst' },
    ],
    classificationSource: {
      name: "ParlGov 2024 (Döring & Manow) — entrée « New Zealand First Party » (ID 891), Nouvelle-Zélande",
      url: 'https://parlgov.fly.dev/data/parties/nzl/891/',
      accessedOn: '2026-10-20',
      note: "Classé dans la famille « Conservative » par ParlGov, et non dans la famille « Right-wing ». The PopuList, limitée à l'Europe, ne code pas ce parti. L'inclusion repose sur la ligne migratoire du parti (voir « Intention »), pas sur ce classement.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: "Reuters via TimesLIVE — New Zealand First's culture-war policies lack broad appeal, warn analysts",
        url: 'https://www.timeslive.co.za/news/world/2026-10-12-new-zealand-firsts-culture-war-policies-lack-broad-appeal-warn-analysts/',
        accessedOn: '2026-10-22',
        note: "Selon Reuters (12 octobre 2026), Winston Peters a proposé des restrictions à l'immigration pour l'élection du 7 novembre 2026, en dénonçant le niveau élevé de l'immigration. Wikipédia rapporte un plafond annuel de 7 000 à 15 000 migrants « sérieusement qualifiés », d'après une page du programme archivée en 2012 (https://en.wikipedia.org/wiki/New_Zealand_First). Le programme officiel de 2026 n'a pas pu être consulté (vérification anti-robot sur nzfirst.nz). Critère (a) de la méthodologie.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: '1News',
        url: 'https://www.1news.co.nz/2026/09/07/peters-signals-benefits-as-well-as-super-require-citizenship-under-nz-first-policy/',
        accessedOn: '2026-10-20',
        note: "Campagne de 2026 : réserver la retraite publique (NZ Super) aux citoyens à partir de 2029 ; Winston Peters a évoqué la même condition pour d'autres prestations, sans proposition formelle. Rien n'a été déposé comme texte de loi. Au gouvernement depuis 2023 : les mesures adoptées par ce gouvernement n'ont pas été examinées.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections générales 2026',
        chamber: 'Parlement néo-zélandais',
        level: 'national',
        date: '2026-11-07',
        seats: 12,
        totalSeats: 130,
        votePercent: 9.6,
        source: {
          name: 'Wikipedia — 2026 New Zealand general election',
          url: 'https://en.wikipedia.org/wiki/2026_New_Zealand_general_election',
          accessedOn: '2026-12-01',
          note: "Résultats officiels déclarés le 27 novembre 2026 ; aucun siège de circonscription.",
        },
      },
      {
        label: 'Élections générales 2023',
        chamber: 'Parlement néo-zélandais',
        level: 'national',
        date: '2023-10-14',
        seats: 8,
        totalSeats: 123,
        votePercent: 6.08,
        source: {
          name: 'Wikipedia — 2023 New Zealand general election',
          url: 'https://en.wikipedia.org/wiki/2023_New_Zealand_general_election',
          accessedOn: '2026-09-09',
          note: "A détenu la clé de la majorité gouvernementale : National et ACT réunis (59 sièges) devaient s'allier à NZ First pour dépasser le seuil de 62 sièges.",
        },
      },
    ],
    founded: 1993,
    description:
      "Fondé en 1993 par Winston Peters, ancien député du National Party. A participé à plusieurs gouvernements de coalition, travaillistes et nationaux, depuis sa fondation.",
    descriptionSources: [
      {
        name: "Wikipedia — New Zealand First",
        url: "https://en.wikipedia.org/wiki/New_Zealand_First",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'ekre',
    name: 'Eesti Konservatiivne Rahvaerakond (EKRE)',
    countryCode: 'EE',
    positioning: 'National-conservateur, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Neuf membres dans son groupe au Riigikogu, contre 17 élus en mars 2023 : une scission en 2024 (exclusion de plusieurs cadres, dont l'ancien président du Riigikogu Henn Põlluaas, à l'origine du parti rival ERK), puis de nouveaux départs en 2026. Dans l'opposition au gouvernement de Kristen Michal, formé du Parti de la réforme et d'Eesti 200 depuis mars 2025 et minoritaire depuis août 2026, le parti mène des actions d'obstruction parlementaire.",
    electoralStatusSource: {
      name: "Riigikogu, données ouvertes — membres du parlement",
      url: "https://api.riigikogu.ee/api/plenary-members?lang=et",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — Kristen Michal's cabinet",
        url: "https://en.wikipedia.org/wiki/Kristen_Michal%27s_cabinet",
        accessedOn: '2026-12-25',
      },
      {
        name: "OSW — Estonia: Michal's new centre-right government",
        url: "https://www.osw.waw.pl/en/publikacje/analyses/2025-03-26/estonia-michals-new-centre-right-government",
        accessedOn: '2026-12-25',
      },
      {
        name: "Riigikogu",
        url: "https://www.riigikogu.ee/fraktsioonide-teated/eesti-konservatiivse-rahvaerakonna-fraktsioon/ekre-alustab-riigikogus-taiemahulist-obstruktsiooni-valitsuse-poliitika-pidurdamiseks/",
        accessedOn: '2026-09-08',
      },
    ],
    currentSeats: [
      {
        chamber: "Riigikogu",
        seats: 9,
        totalSeats: 101,
        source: {
          name: "Riigikogu, données ouvertes — membres du parlement",
          url: "https://api.riigikogu.ee/api/plenary-members?lang=et",
          accessedOn: '2026-12-25',
          note: "Membres du groupe parlementaire EKRE.",
        },
      },
    ],
    officialWebsite: 'https://ekre.ee',
    socialAccounts: [
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Eesti Konservatiivne Rahvaerakond » (Estonie)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: "ERR News — EKRE vows national focus and an end to 'Russifying' immigration",
        url: 'https://news.err.ee/1609967681/ekre-vows-national-focus-and-an-end-to-russifying-immigration',
        accessedOn: '2026-10-20',
        note: "Déclaration adoptée par le conseil du parti en mars 2026 en vue des législatives de 2027 : refonte radicale de la politique migratoire et fin de l'immigration qualifiée de « russifiante ».",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Riigikogu — eelnõu 145 SE (2020), registre officiel",
        url: "https://api.riigikogu.ee/api/volumes/drafts/7c3765b5-b4be-4fab-a037-1711e4603961?lang=ET",
        accessedOn: '2026-10-20',
        note: "Statut à revérifier. Le parti a participé au gouvernement d'avril 2019 à janvier 2021, avec le ministère de l'Intérieur. Une loi de 2020 visant à limiter le détournement des règles de travail des étrangers (salaire au moins égal au salaire moyen estonien) a été adoptée sur projet de ce gouvernement ; les règles ont été modifiées depuis et son maintien en vigueur n'a pas pu être établi. En 2022, sa proposition de loi 628 SE sur les étrangers et l'enseignement supérieur a été rejetée.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2023',
        chamber: 'Riigikogu',
        level: 'national',
        date: '2023-03-05',
        seats: 17,
        totalSeats: 101,
        votePercent: 16.1,
        source: {
          name: 'ERR — Top six takeaways from Estonia\'s 2023 Riigikogu elections',
          url: 'https://news.err.ee/1608905345/top-six-takeaways-from-estonia-s-2023-riigikogu-elections',
          accessedOn: '2026-09-09',
          note: "Le groupe parlementaire a depuis été réduit à neuf membres par des scissions (2024, 2026), sans nouvelle élection.",
        },
      },
      {
        label: 'Élections législatives 2019',
        chamber: 'Riigikogu',
        level: 'national',
        date: '2019-03-03',
        seats: 19,
        totalSeats: 101,
        votePercent: 17.76,
        source: {
          name: "Wikipedia — 2019 Estonian parliamentary election",
          url: 'https://en.wikipedia.org/wiki/2019_Estonian_parliamentary_election',
          accessedOn: '2026-09-15',
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 1,
        totalSeats: 7,
        votePercent: 14.8,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Estonie",
          url: 'https://results.elections.europa.eu/en/national-results/estonia/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 0,
      totalCountryMeps: 7,
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Un élu en 2024, Jaak Madison, qui a quitté le parti après l'élection et siège pour le Parti du centre.",
      },
    },
    founded: 2012,
    description:
      "Fondé en mars 2012 par la fusion de l'Union populaire estonienne (Eestimaa Rahvaliit) et du Mouvement patriotique estonien. Dirigé depuis juillet 2020 par Martin Helme, qui a succédé à son père, Mart Helme, président du parti depuis 2013.",
    descriptionSources: [
      {
        name: "Wikipedia — Conservative People's Party of Estonia",
        url: "https://en.wikipedia.org/wiki/Conservative_People's_Party_of_Estonia",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'nacionala-apvieniba',
    name: 'Nacionālā apvienība (Alliance nationale)',
    countryCode: 'LV',
    positioning: 'National-conservateur, droite radicale',
    electoralStatus: 'pouvoir',
    electoralStatusDetail:
      "Au gouvernement : partenaire de la Liste unie (Apvienotais saraksts) dans le second gouvernement d'Andris Kulbergs, en fonction depuis le 17 novembre 2026, après avoir participé au précédent, formé le 28 mai 2026. Le parti y détient trois ministères : l'Intérieur (Jānis Dombrava), la Culture (Nauris Puntulis) et les Affaires sociales (Ilze Indriksone).",
    electoralStatusSource: {
      name: "Wikipedia — Second Kulbergs cabinet",
      url: "https://en.wikipedia.org/wiki/Second_Kulbergs_cabinet",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "LSM.lv",
        url: "https://www.lsm.lv/raksts/zinas/latvija/28.05.2026-apvienotais-saraksts-nacionala-apvieniba-jauna-vienotiba-un-zzs-paraksta-koalicijas-ligumu-un-valdibas-deklaraciju.a649007/",
        accessedOn: '2026-09-08',
      },
    ],
    currentSeats: [
      {
        chamber: "Saeima",
        seats: 10,
        totalSeats: 100,
        source: {
          name: "Wikipédia — 15. Saeima",
          url: "https://lv.wikipedia.org/wiki/15._Saeima",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://www.nacionalaapvieniba.lv',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/vl_tblnnk' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Nacionālā Apvienība » (Lettonie)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé d'extrême droite ; non codé populiste. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: "LV portāls — Valdība atbalsta Iekšlietu ministrijas sagatavoto visaptverošo imigrācijas ierobežošanas plānu",
        url: "https://lvportals.lv/dienaskartiba/394845-valdiba-atbalsta-iekslietu-ministrijas-sagatavoto-visaptveroso-imigracijas-ierobezosanas-planu-2026",
        accessedOn: '2026-10-20',
        note: "Le plan de restriction de l'immigration du ministre de l'Intérieur Jānis Dombrava (Alliance nationale) prévoit des quotas d'entrée pour les ressortissants de pays tiers et des conditions renforcées pour les étudiants étrangers et les titres de séjour.",
      },
    },
    actionStatus: {
      tag: 'mesures_concretes',
      source: {
        name: "LV portāls — Valdība atbalsta Iekšlietu ministrijas sagatavoto visaptverošo imigrācijas ierobežošanas plānu",
        url: 'https://lvportals.lv/dienaskartiba/394845-valdiba-atbalsta-iekslietu-ministrijas-sagatavoto-visaptveroso-imigracijas-ierobezosanas-planu-2026',
        accessedOn: '2026-10-20',
        note: "Le Conseil des ministres a approuvé le 22 septembre 2026 le plan global de restriction de l'immigration (71 mesures : quotas d'entrée de ressortissants de pays tiers, conditions renforcées pour les étudiants étrangers et les titres de séjour) préparé par le ministère de l'Intérieur de Jānis Dombrava (Alliance nationale), en poste depuis le 29 mai 2026.",
      },
    },
    electoralHistory: [
      {
        label: "Élections législatives 2026",
        chamber: "Saeima",
        level: 'national',
        date: '2026-10-03',
        seats: 10,
        totalSeats: 100,
        votePercent: 9.02,
        source: {
          name: "Wikipedia — 2026 Latvian parliamentary election",
          url: "https://en.wikipedia.org/wiki/2026_Latvian_parliamentary_election",
          accessedOn: '2026-12-25',
          note: "Résultats définitifs. Le parti gouverne avec la Liste unie depuis le 17 novembre 2026.",
        },
      },
      {
        label: 'Élections législatives 2022',
        chamber: 'Saeima',
        level: 'national',
        date: '2022-10-01',
        seats: 13,
        totalSeats: 100,
        votePercent: 9.4,
        source: {
          name: "Wikipedia — 2022 Latvian parliamentary election",
          url: "https://en.wikipedia.org/wiki/2022_Latvian_parliamentary_election",
          accessedOn: '2026-12-25',
          note: "13 sièges, comme en 2018, avec une part de voix en recul (environ 11 % en 2018) ; entré dans la coalition gouvernementale de Krišjānis Kariņš après ce scrutin.",
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-08',
        seats: 2,
        totalSeats: 9,
        votePercent: 22.07,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Lettonie",
          url: 'https://results.elections.europa.eu/en/national-results/latvia/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 2,
      totalCountryMeps: 9,
      europeanGroup: "Conservateurs et réformistes européens (ECR)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
      },
    },
    founded: 2010,
    description:
      "Né en juillet 2010 de l'alliance électorale de Tēvzemei un Brīvībai/LNNK et de Visu Latvijai!, devenue un parti unique en juillet 2011. Membre de coalitions gouvernementales à plusieurs reprises depuis 2011.",
    descriptionSources: [
      {
        name: "Wikipedia — National Alliance (Latvia)",
        url: "https://en.wikipedia.org/wiki/National_Alliance_(Latvia)",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'adr-luxembourg',
    name: 'Alternativ Demokratesch Reformpartei (ADR)',
    countryCode: 'LU',
    positioning: 'National-conservateur, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Parti d'opposition, face au gouvernement CSV-DP (Frieden-Bettel) en fonction depuis le 17 novembre 2023. Entré au Parlement européen pour la première fois aux élections de 2024 ; son eurodéputé, Fernand Kartheiser, siège parmi les non-inscrits depuis son exclusion du groupe ECR en 2025.",
    electoralStatusSource: {
      name: "Wikipedia — Frieden-Bettel Government",
      url: "https://en.wikipedia.org/wiki/Frieden-Bettel_Government",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Euronews — EU Parliament Conservatives expel Luxembourgish MEP for trip to Moscow",
        url: "https://www.euronews.com/2025/05/26/eu-parliaments-conservatives-expel-luxembourgish-mep-for-trip-to-moscow",
        accessedOn: '2026-12-25',
      },
    ],
    currentSeats: [
      {
        chamber: "Chambre des députés",
        seats: 5,
        totalSeats: 60,
        source: {
          name: "Chambre des députés du Luxembourg — liste des députés",
          url: "https://www.chd.lu/en/deputies",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://adr.lu',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/adr_lu' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Alternativ Demokratesch Reformpartei » (Luxembourg)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste et d'extrême droite depuis 2022 (cas limite). Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'Le Quotidien',
        url: 'https://lequotidien.lu/politique-societe/ladr-veut-stopper-la-migration-irreguliere/',
        accessedOn: '2026-10-20',
        note: "Le parti veut « stopper la migration irrégulière » et estime que le Luxembourg « ne peut pas accueillir davantage de migrants, excepté ceux qui ont un vrai droit à l'asile et arrivent par des voies légales » (Le Quotidien, 10 novembre 2023).",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: 'Le Quotidien',
        url: 'https://lequotidien.lu/politique-societe/ladr-veut-stopper-la-migration-irreguliere/',
        accessedOn: '2026-10-20',
        note: "Parti d'opposition sans participation gouvernementale. Statut à vérifier : le registre de la Chambre des députés n'a pas pu être consulté le 20 octobre 2026 (accès automatisé refusé).",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2023',
        chamber: 'Chambre des députés',
        level: 'national',
        date: '2023-10-08',
        seats: 5,
        totalSeats: 60,
        votePercent: 9.54,
        source: {
          name: 'IPU Parline — Luxembourg Chamber of Deputies October 2023 Election',
          url: 'https://data.ipu.org/parliament/LU/LU-LC01/election/LU-LC01-E20231008/',
          accessedOn: '2026-09-09',
          note: 'Quatrième force du pays, derrière le CSV, le DP et le LSAP.',
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 1,
        totalSeats: 6,
        votePercent: 11.77,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Luxembourg",
          url: 'https://results.elections.europa.eu/en/national-results/luxembourg/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 1,
      totalCountryMeps: 6,
      europeanGroup: "Non-inscrits",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Fernand Kartheiser, premier élu du parti au Parlement européen ; il siège hors du groupe ECR depuis le 4 juin 2025.",
      },
    },
    founded: 1987,
    description:
      "Fondé en 1987 comme parti de défense des droits à pension, réorienté progressivement vers un profil national-conservateur centré sur l'immigration et l'identité nationale.",
    descriptionSources: [
      {
        name: "Wikipedia — Alternative Democratic Reform Party",
        url: "https://en.wikipedia.org/wiki/Alternative_Democratic_Reform_Party",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'elam',
    name: 'Εθνικό Λαϊκό Μέτωπο (ELAM)',
    countryCode: 'CY',
    positioning: 'National-populiste, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Aux élections législatives du 24 mai 2026, le parti passe de 4 à 8 sièges (10,9 % des voix, contre 6,8 % en 2021) et devient, à égalité de sièges avec le DIKO, la troisième force derrière le DISY et l'AKEL.",
    electoralStatusSource: {
      name: "Wikipedia — 2026 Cypriot legislative election",
      url: "https://en.wikipedia.org/wiki/2026_Cypriot_legislative_election",
      accessedOn: '2026-12-25',
    },
    currentSeats: [
      {
        chamber: "Chambre des représentants",
        seats: 8,
        totalSeats: 56,
        source: {
          name: "Wikipedia — ELAM (Cyprus)",
          url: "https://en.wikipedia.org/wiki/ELAM_(Cyprus)",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://elamcy.com',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/ELAM_official' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Ethniko Laiko Metopo » (Chypre)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste (cas limite) et d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'Anixneuseis.gr',
        url: 'https://www.anixneuseis.gr/%CE%BA%CF%8D%CF%80%CF%81%CE%BF%CF%82-2026-%CE%BD%CE%AF%CE%BA%CE%B7-%CE%B4%CE%B7%CF%83%CF%85-%CE%AC%CE%BD%CE%BF%CE%B4%CE%BF%CF%82-%CE%B5%CE%BB%CE%B1%CE%BC-%CE%B5%CE%AF%CF%83%CE%BF%CE%B4%CE%BF%CF%82-%CE%B1%CE%BD%CF%84%CE%B9%CF%83%CF%85%CF%83%CF%84%CE%B7%CE%BC%CE%B9%CE%BA%CF%8E%CE%BD-%CE%BA%CE%B1%CE%B9-%CE%BC%CE%AE%CE%BD%CF%85%CE%BC%CE%B1-%CF%86%CE%B8%CE%BF%CF%81%CE%AC%CF%82-%CF%80%CF%81%CE%BF%CF%82-%CF%84%CE%BF-%CF%80%CE%BF%CE%BB%CE%B9%CF%84%CE%B9%CE%BA%CF%8C-%CE%BA%CE%AD%CE%BD%CF%84%CF%81%CE%BF/',
        unverified: "lien mort le 2026-10-20",
        note: "Position migratoire à documenter.",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: 'Anixneuseis.gr',
        url: 'https://www.anixneuseis.gr/%CE%BA%CF%8D%CF%80%CF%81%CE%BF%CF%82-2026-%CE%BD%CE%AF%CE%BA%CE%B7-%CE%B4%CE%B7%CF%83%CF%85-%CE%AC%CE%BD%CE%BF%CE%B4%CE%BF%CF%82-%CE%B5%CE%BB%CE%B1%CE%BC-%CE%B5%CE%AF%CF%83%CE%BF%CE%B4%CE%BF%CF%82-%CE%B1%CE%BD%CF%84%CE%B9%CF%83%CF%85%CF%83%CF%84%CE%B7%CE%BC%CE%B9%CE%BA%CF%8E%CE%BD-%CE%BA%CE%B1%CE%B9-%CE%BC%CE%AE%CE%BD%CF%85%CE%BC%CE%B1-%CF%86%CE%B8%CE%BF%CF%81%CE%AC%CF%82-%CF%80%CF%81%CE%BF%CF%82-%CF%84%CE%BF-%CF%80%CE%BF%CE%BB%CE%B9%CF%84%CE%B9%CE%BA%CF%8C-%CE%BA%CE%AD%CE%BD%CF%84%CF%81%CE%BF/',
        unverified: "lien mort le 2026-10-20 ; registre de la Chambre des représentants inaccessible",
        note: "Parti d'opposition sans participation gouvernementale. Statut à vérifier : le registre de la Chambre des représentants de Chypre n'a pas pu être consulté le 20 octobre 2026 (accès automatisé refusé).",
      },
    },
    electoralHistory: [
      {
        label: 'Élections législatives 2026',
        chamber: 'Chambre des représentants',
        level: 'national',
        date: '2026-05-24',
        seats: 8,
        totalSeats: 56,
        votePercent: 10.9,
        source: {
          name: "Wikipedia — 2026 Cypriot legislative election",
          url: "https://en.wikipedia.org/wiki/2026_Cypriot_legislative_election",
          accessedOn: '2026-12-25',
          note: "De 4 à 8 sièges. Troisième parti en voix, à égalité de sièges avec DIKO (8).",
        },
      },
      {
        label: 'Élections législatives 2021',
        chamber: 'Chambre des représentants',
        level: 'national',
        date: '2021-05-30',
        seats: 4,
        totalSeats: 56,
        votePercent: 6.78,
        source: {
          name: 'IPU Parline — Cyprus House of Representatives May 2021 Election',
          url: 'https://data.ipu.org/parliament/CY/CY-LC01/election/CY-LC01-E20210530/',
          accessedOn: '2026-09-09',
        },
      },
      {
        label: 'Élections européennes 2024',
        chamber: 'Parlement européen',
        level: 'european',
        date: '2024-06-09',
        seats: 1,
        totalSeats: 6,
        votePercent: 11.19,
        source: {
          name: "Parlement européen — résultats des élections européennes 2024, Chypre",
          url: 'https://results.elections.europa.eu/en/national-results/cyprus/2024-2029/',
          accessedOn: '2026-12-23',
        },
      },
    ],
    europeanRepresentation: {
      meps: 1,
      totalCountryMeps: 6,
      europeanGroup: "Conservateurs et réformistes européens (ECR)",
      source: {
        name: "Parlement européen, données ouvertes — députés en exercice",
        url: "https://data.europarl.europa.eu/api/v2/meps/show-current",
        accessedOn: '2026-12-25',
        note: "Geadis Geadi, premier élu du parti au Parlement européen.",
      },
    },
    founded: 2008,
    description:
      "Fondé en 2008. Troisième force politique de Chypre depuis les élections législatives de mai 2026, en forte progression électorale depuis sa création.",
    descriptionSources: [
      {
        name: "Wikipedia — ELAM (Cyprus)",
        url: "https://en.wikipedia.org/wiki/ELAM_(Cyprus)",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — 2026 Cypriot legislative election",
        url: "https://en.wikipedia.org/wiki/2026_Cypriot_legislative_election",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'midflokkurinn',
    name: 'Miðflokkurinn (Parti du centre)',
    countryCode: 'IS',
    positioning: 'National-conservateur, droite radicale',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Huit sièges sur 63 à l'Althing depuis les élections du 30 novembre 2024 (12,1 % des voix), contre trois en 2021. Dans l'opposition au gouvernement de Kristrún Frostadóttir. Aux élections municipales de Reykjavik de mai 2026, le parti passe de 0 à 3 sièges au conseil municipal de la capitale (11,36 % des voix).",
    electoralStatusSource: {
      name: "Wikipedia — Centre Party (Iceland)",
      url: "https://en.wikipedia.org/wiki/Centre_Party_(Iceland)",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Wikipedia — Cabinet of Kristrún Frostadóttir",
        url: "https://en.wikipedia.org/wiki/Cabinet_of_Kristr%C3%BAn_Frostad%C3%B3ttir",
        accessedOn: '2026-12-25',
      },
      {
        name: "Iceland Review — Major changes ahead for Reykjavik City Council",
        url: "https://www.icelandreview.com/news/major-changes-ahead-for-reykjavik-city-council-after-election-results/",
        accessedOn: '2026-09-10',
      },
    ],
    currentSeats: [
      {
        chamber: "Althing",
        seats: 8,
        totalSeats: 63,
        source: {
          name: "Wikipedia — Centre Party (Iceland)",
          url: "https://en.wikipedia.org/wiki/Centre_Party_(Iceland)",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://midflokkurinn.is',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/midflokkurinn' },
    ],
    classificationSource: {
      name: "The PopuList 4.0 — entrée « Miðflokkurinn » (Islande)",
      url: 'https://popu-list.github.io/Data/The%20PopuList%204.0.csv',
      accessedOn: '2026-10-20',
      note: "Codé populiste ; non codé d'extrême droite. Version 4.0 du jeu de données (mai 2026), qui couvre les élections nationales de 31 pays européens du 1er janvier 1989 au 1er mai 2026. Inclusion au titre du critère (a) de la méthodologie : le programme du parti demande de réduire le flux d'immigrants vers l'Islande « dans tous les domaines » (voir « Intention »).",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: "Miðflokkurinn — Gæsla landamæra og málefni hælisleitenda og flóttamanna (programme du parti)",
        url: 'https://midflokkurinn.is/stefna/gaesla-landamaera-og-malefni-haelisleitenda-og-flottamanna/',
        accessedOn: '2026-10-20',
        note: "Le parti demande une nouvelle loi sur les étrangers fondée sur « la volonté et les intérêts de la nation », un arrêt temporaire de cinq ans de l'octroi de l'asile, l'exclusion du droit d'asile pour les personnes entrées irrégulièrement, et de « réduire le flux d'immigrants vers l'Islande dans tous les domaines ».",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "Althingi — þingmál 158/35 « veiting íslensks ríkisborgararéttar » (registre officiel, XML)",
        url: "https://www.althingi.is/altext/xml/thingmalalisti/thingmal/?lthing=158&malnr=35",
        accessedOn: '2026-10-20',
        note: "Parti d'opposition. Sa proposition de résolution sur l'octroi de la nationalité islandaise (Snorri Másson et sept autres députés), non examinée lors de la session 2025-2026, a été redéposée en septembre 2026 et attend sa première lecture. Aucun texte migratoire de ses députés n'a été adopté depuis 2024.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections municipales de Reykjavik 2026',
        chamber: 'Conseil municipal de Reykjavik',
        level: 'local',
        date: '2026-05-16',
        seats: 3,
        totalSeats: 23,
        votePercent: 11.36,
        source: {
          name: 'Wikipedia — 2026 Reykjavík City Council election',
          url: 'https://en.wikipedia.org/wiki/2026_Reykjav%C3%ADk_City_Council_election',
          accessedOn: '2026-09-10',
          note: "Le parti avait eu un élu en 2018, puis aucun en 2022 (Wikipedia — Reykjavík City Council, consulté le 2026-12-25).",
        },
      },
      {
        label: 'Élections législatives 2024',
        chamber: 'Althing',
        level: 'national',
        date: '2024-11-30',
        seats: 8,
        totalSeats: 63,
        votePercent: 12.1,
        source: {
          name: 'Wikipedia — 2024 Icelandic parliamentary election',
          url: 'https://en.wikipedia.org/wiki/2024_Icelandic_parliamentary_election',
          accessedOn: '2026-12-25',
        },
      },
      {
        label: 'Élections législatives 2021',
        chamber: 'Althing',
        level: 'national',
        date: '2021-09-25',
        seats: 3,
        totalSeats: 63,
        votePercent: 5.45,
        source: {
          name: 'Wikipedia — 2021 Icelandic parliamentary election',
          url: 'https://en.wikipedia.org/wiki/2021_Icelandic_parliamentary_election',
          accessedOn: '2026-12-25',
        },
      },
    ],
    founded: 2017,
    description:
      "Fondé en 2017 par Sigmundur Davíð Gunnlaugsson, ancien Premier ministre islandais contraint à la démission lors du scandale des Panama Papers en 2016.",
    descriptionSources: [
      {
        name: "Wikipedia — Centre Party (Iceland)",
        url: "https://en.wikipedia.org/wiki/Centre_Party_(Iceland)",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — Sigmundur Davíð Gunnlaugsson",
        url: "https://en.wikipedia.org/wiki/Sigmundur_Dav%C3%AD%C3%B0_Gunnlaugsson",
        accessedOn: '2026-12-25',
      },
    ],
  },
  {
    slug: 'sanseito',
    name: '参政党 (Sanseitō)',
    countryCode: 'JP',
    positioning: 'Nationaliste japonais, populiste de droite radicale à extrême droite',
    electoralStatus: 'opposition',
    electoralStatusDetail:
      "Dans l'opposition aux deux chambres de la Diète, avec 15 sièges sur 465 à la Chambre des représentants et 15 sur 248 à la Chambre des conseillers. Le parti est passé de 4 à 30 parlementaires en sept mois, à la faveur de deux scrutins nationaux successifs : les sénatoriales du 20 juillet 2025 (de 1 à 15 conseillers) puis les élections générales anticipées du 8 février 2026 (de 3 à 15 députés). Lors de ce dernier scrutin, le PLD de Sanae Takaichi a obtenu à lui seul plus des deux tiers des sièges ; Sanseitō est devenu le troisième parti d'opposition de la Chambre des représentants.",
    electoralStatusSource: {
      name: "Shūgiin — composition par groupe",
      url: "https://www.shugiin.go.jp/internet/itdb_annai.nsf/html/statics/shiryo/kaiha_m.htm",
      accessedOn: '2026-12-25',
    },
    electoralStatusMoreSources: [
      {
        name: "Sangiin — composition par groupe",
        url: "https://www.sangiin.go.jp/japanese/joho1/kousei/giin/221/giinsu.htm",
        accessedOn: '2026-12-25',
      },
      {
        name: "Wikipedia — 2026 Japanese general election",
        url: "https://en.wikipedia.org/wiki/2026_Japanese_general_election",
        accessedOn: '2026-09-13',
      },
    ],
    currentSeats: [
      {
        chamber: "Chambre des représentants (Shūgiin)",
        seats: 15,
        totalSeats: 465,
        source: {
          name: "Shūgiin — composition par groupe",
          url: "https://www.shugiin.go.jp/internet/itdb_annai.nsf/html/statics/shiryo/kaiha_m.htm",
          accessedOn: '2026-12-25',
        },
      },
      {
        chamber: "Chambre des conseillers (Sangiin)",
        seats: 15,
        totalSeats: 248,
        source: {
          name: "Sangiin — composition par groupe",
          url: "https://www.sangiin.go.jp/japanese/joho1/kousei/giin/221/giinsu.htm",
          accessedOn: '2026-12-25',
        },
      },
    ],
    officialWebsite: 'https://sanseito.jp',
    socialAccounts: [
      { platform: 'X', url: 'https://x.com/sansei411' },
      { platform: 'YouTube', url: 'https://www.youtube.com/@sanseito-official' },
    ],
    classificationSource: {
      name: "The Conversation — Rightwing populist Sanseitō party shakes Japan with election surge",
      url: "https://theconversation.com/rightwing-populist-sanseito-party-shakes-japan-with-election-surge-261303",
      accessedOn: '2026-10-20',
      note: "Décrit comme un parti populiste de droite faisant campagne sur une plateforme « anti-étrangers et anti-immigration » sous le slogan « Japanese First » (21 juillet 2025). Sanseitō n'est codé ni par The PopuList, limitée à l'Europe, ni par ParlGov, qui couvre le Japon mais dont les données s'arrêtent en 2023 (vérifié le 2026-10-20). L'article de l'Asia-Pacific Journal cité jusqu'ici n'a pas pu être consulté.",
    },
    intention: {
      tag: 'reduction',
      source: {
        name: 'The Conversation — Rightwing populist Sanseitō party shakes Japan with election surge',
        url: 'https://theconversation.com/rightwing-populist-sanseito-party-shakes-japan-with-election-surge-261303',
        accessedOn: '2026-10-20',
        note: "Campagne de 2025 sous le slogan « Japanese First » ; son président Sohei Kamiya promet une « régulation des étrangers ».",
      },
    },
    actionStatus: {
      tag: 'programme',
      source: {
        name: "参議院 — 外国人総合政策庁の設置等による外国人政策の総合的な推進に関する法律案 (proposition de loi n° 9, 221e session)",
        url: "https://www.sangiin.go.jp/japanese/joho1/kousei/gian/221/meisai/m221100221009.htm",
        accessedOn: '2026-10-20',
        note: "Parti d'opposition n'ayant jamais participé à un gouvernement. Le 17 juin 2026, son président Sohei Kamiya et trois autres sénateurs ont déposé une proposition de loi créant une agence chargée de la politique des étrangers ; au dernier relevé du registre du Sénat (19 juin 2026), elle n'avait été ni renvoyée en commission ni votée.",
      },
    },
    electoralHistory: [
      {
        label: 'Élections générales anticipées 2026',
        chamber: 'Chambre des représentants (Shūgiin)',
        level: 'national',
        date: '2026-02-08',
        seats: 15,
        totalSeats: 465,
        votePercent: 7.44,
        source: {
          name: 'Wikipedia — 2026 Japanese general election',
          url: 'https://en.wikipedia.org/wiki/2026_Japanese_general_election',
          accessedOn: '2026-09-13',
          note: "Gain de 12 sièges, tous obtenus à la représentation proportionnelle. Scrutin anticipé convoqué par la Première ministre Sanae Takaichi, remporté par le PLD avec 316 sièges sur 465.",
        },
      },
      {
        label: 'Élections à la Chambre des conseillers 2025',
        chamber: 'Chambre des conseillers (Sangiin)',
        level: 'national',
        date: '2025-07-20',
        seats: 14,
        totalSeats: 248,
        seatsContested: 125,
        votePercent: 12.55,
        source: {
          name: 'Wikipedia — 2025 Japanese House of Councillors election',
          url: 'https://en.wikipedia.org/wiki/2025_Japanese_House_of_Councillors_election',
          accessedOn: '2026-09-13',
          note: "14 sièges remportés sur les 125 renouvelés ce jour-là, portant le groupe à 15 sur 248. Troisième score national à la proportionnelle.",
        },
      },
      {
        label: 'Élections à la Chambre des conseillers 2022',
        chamber: 'Chambre des conseillers (Sangiin)',
        level: 'national',
        date: '2022-07-10',
        seats: 1,
        totalSeats: 248,
        seatsContested: 125,
        votePercent: 3.33,
        source: {
          name: 'Wikipedia — Sanseitō',
          url: 'https://en.wikipedia.org/wiki/Sanseit%C5%8D',
          accessedOn: '2026-09-13',
          note: "Première entrée au Parlement, deux ans après la fondation du parti, avec l'élection de son fondateur Sohei Kamiya.",
        },
      },
    ],
    localImplantation: {
      summary:
        "Maillage local en construction rapide mais encore marginal à l'échelle du pays : environ 200 conseillers municipaux sur les 28 696 que compte le Japon, et 5 conseillers préfectoraux sur 2 614. Le parti s'appuie sur un réseau de sections locales issu de sa base YouTube plutôt que sur des implantations anciennes.",
      source: {
        name: 'Wikipedia — Sanseitō',
        url: 'https://en.wikipedia.org/wiki/Sanseit%C5%8D',
        accessedOn: '2026-09-13',
      },
    },
    founded: 2020,
    description:
      "Fondé en 2020 par Sohei Kamiya, ancien conseiller municipal de Suita (préfecture d'Osaka), et les deux autres créateurs d'une chaîne YouTube conservatrice lancée en avril 2019. Il a fait campagne en 2025 et 2026 sous le slogan « les Japonais d'abord ».",
    descriptionSources: [
      {
        name: "Wikipedia — Sanseitō",
        url: "https://en.wikipedia.org/wiki/Sanseit%C5%8D",
        accessedOn: '2026-12-25',
      },
    ],
  },
];

export function getPartiesByCountry(countryCode?: string) {
  if (!countryCode) return parties;
  return parties.filter((p) => p.countryCode === countryCode);
}

export function getPartyBySlug(slug: string) {
  return parties.find((p) => p.slug === slug);
}
