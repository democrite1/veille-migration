import type { NewsItem } from './types';

/**
 * Journalistic coverage only — no directory listing, no membership/contact links,
 * per the site's editorial rule for this section.
 */
export const news: NewsItem[] = [
  {
    id: 'saxe-anhalt-coordination-remigration',
    title: "Saxe-Anhalt : le premier ministre-président AfD annonce une « coordination pour la remigration »",
    countries: ['DE'],
    date: '2026-12-15',
    summary:
      "Élu le 8 décembre 2026 ministre-président de Saxe-Anhalt par le Landtag, au second tour de scrutin, Ulrich Siegmund est le premier membre de l'AfD à diriger un Land. Le 15 décembre, dans sa première déclaration de politique générale, il a annoncé la création « sans délai », au sein de la chancellerie du Land, d'une « Koordinierungsstelle Remigration » (cellule de coordination pour la remigration). Selon lui, cette structure interministérielle doit repérer et supprimer les « incitations indues » à l'immigration illégale, notamment dans les domaines social et de l'intérieur, et faciliter les départs volontaires. Issu de la recherche sur les migrations, le terme « remigration » désigne chez l'extrême droite le départ d'un grand nombre de personnes d'origine étrangère, y compris sous la contrainte ; l'AfD affirme qu'il ne vise pas les citoyens allemands mais le « retour conforme à la loi » des étrangers tenus de quitter le territoire.",
    legalStatus:
      "Annonce faite devant le Landtag le 15 décembre 2026 ; à la date de la dépêche, la cellule restait à créer et aucun texte en précisant les moyens n'avait été rendu public.",
    source: {
      name: 'Jüdische Allgemeine — Siegmund will »Koordinierungsstelle Remigration« einrichten',
      url: 'https://www.juedische-allgemeine.de/politik/siegmund-will-koordinierungsstelle-remigration-einrichten/',
      accessedOn: '2026-12-23',
      note: "Dépêche dpa du 15 décembre 2026. Élection au second tour le 8 décembre 2026 : The Guardian, « Far-right politician elected as German state premier for first time since 1945 » (https://www.theguardian.com/world/2026/dec/08/far-right-afd-ulrich-siegmund-elected-germany-saxony-anhalt).",
    },
  },
  {
    id: 'save-europe-act',
    title: "« Save Europe Act » : la Commission refuse d'enregistrer le projet d'initiative citoyenne européenne sur la remigration",
    countries: ['EU'],
    date: '2026-07-22',
    summary:
      "Projet d'initiative citoyenne européenne (ICE) porté par la commentatrice néerlandaise Eva Vlaardingerbroek et l'activiste identitaire autrichien Martin Sellner. Il réclamait un moratoire temporaire sur les nouvelles voies d'immigration « non occidentale », y compris les visas d'études et le regroupement familial, au nom de la « continuité ethnique et culturelle » des « peuples autochtones d'Europe ». Le 22 juillet 2026, la Commission européenne a refusé de l'enregistrer : un tel moratoire constituerait une discrimination fondée sur la race et l'origine ethnique, appliquée sans examen individuel, contraire à l'article 21 de la Charte des droits fondamentaux et à l'article 2 du traité sur l'Union européenne. Faute d'enregistrement, la collecte officielle de déclarations de soutien n'a jamais été ouverte : les signatures que revendiquent les organisateurs, plusieurs centaines de milliers selon les médias qui relaient la campagne, relèvent d'une pétition militante, sans valeur juridique au regard du règlement (UE) 2019/788.",
    legalStatus:
      "Enregistrement refusé par décision d'exécution de la Commission C(2026) 5115 du 22 juillet 2026, en application de l'article 6, paragraphe 3, du règlement (UE) 2019/788. Les organisateurs ont annoncé leur intention de contester cette décision en justice ; un recours devant le Tribunal de l'Union européenne reste à confirmer sur le registre de la Cour.",
    source: {
      name: 'InfoMigrants — European Commission rejects registration of citizens initiative to suspend migration channels',
      url: 'https://www.infomigrants.net/en/post/72641/european-commission-rejects-registration-of-citizens-initiatve-to-suspend-migration-channels',
      accessedOn: '2026-10-05',
      note: "Texte de la décision : Commission Implementing Decision C(2026) 5115 final du 22.7.2026 (https://www.parliament.bg/pub/ECD/8451361_EN_ACT_part1_v6.pdf). Une version antérieure de cette entrée présentait le projet comme une ICE en cours et reprenait les chiffres de signatures d'un média partisan.",
    },
  },
  {
    id: 'return-to-the-land',
    title: 'Return to the Land : le réseau de communautés « réservées aux Blancs » contre-attaque en justice contre le DOJ et la presse',
    countries: ['US'],
    date: '2026-08-24',
    summary:
      "Fondée en septembre 2023 par Eric Orwoll dans l'Arkansas, Return to the Land (RTTL) est une organisation privée qui réserve l'installation sur ses terrains aux personnes reconnues, après examen, comme d'ascendance européenne et partageant ses vues séparatistes ; les personnes juives en sont explicitement exclues. Le mouvement a ouvert une deuxième implantation en 2025 et prévoit quatre nouveaux sites (Ozarks, Appalaches). Une conférence internationale rassemblant des figures de l'extrême droite de France, d'Allemagne, d'Afrique du Sud, de Suède, du Royaume-Uni et des États-Unis s'est tenue le 7 février 2026 pour coordonner ce type d'initiatives à l'échelle mondiale.",
    legalStatus:
      "Poursuivie en justice pour discrimination depuis mai 2026 après le refus de vendre un terrain à une candidate d'ascendance juive. Les cofondateurs (Eric Orwoll, Peter Csere) ont depuis contre-attaqué : plainte déposée le 24 août 2026 contre le ministère de la Justice américain, le régulateur des valeurs mobilières de l'Arkansas et le procureur général de l'État pour faire cesser les enquêtes à leur encontre ; plainte distincte en diffamation déposée le 28 juillet 2026 contre Sky News (Royaume-Uni) au sujet d'un documentaire de 2025, réclamant 1,2 million de dollars de dommages compensatoires et 1,5 million de dommages punitifs.",
    source: {
      name: 'Arkansas Advocate / Arkansas Times',
      url: 'https://arkansasadvocate.com/2026/08/25/group-behind-whites-only-community-sues-arkansas-federal-agencies/',
      accessedOn: '2026-09-08',
    },
  },
  {
    id: 'orania-croissance',
    title: 'Orania : la ville autonome afrikaner enregistre son plus grand nombre de naissances depuis sa fondation',
    countries: ['ZA'],
    date: '2026-02-20',
    summary:
      "Fondée en 1991 après la fin de l'apartheid, Orania (Afrique du Sud, environ 3 000 habitants en 2026) est une ville privée autogérée réservée aux Afrikaners, dotée de ses propres institutions locales et d'une monnaie complémentaire, l'Ora. Le conseil municipal a confirmé le 20 février 2026 36 naissances sur l'année 2025, le chiffre le plus élevé depuis la création de la colonie, dans un contexte d'installation croissante de jeunes Afrikaners attirés par un nouveau collège et un sentiment d'appartenance communautaire.",
    legalStatus:
      "Statut légal inchangé : structure fondée sur la propriété privée actionnariale (via la société Vluytjeskraal Aandeleblok), permise par le droit sud-africain de la propriété privée ; ne fait pas l'objet de procédure judiciaire connue.",
    source: {
      name: 'France 24',
      url: 'https://www.france24.com/en/live-news/20260604-south-africa-s-closed-white-enclave-attracting-afrikaner-youth',
      accessedOn: '2026-08-18',
    },
  },
  {
    id: 'afrikaner-refugee-resettlement',
    title: "Réfugiés afrikaners : les États-Unis accueillent des milliers de Sud-Africains blancs ; AfriForum et Solidarity ont refusé l'offre",
    countries: ['US', 'ZA'],
    date: '2026-05-10',
    summary:
      "Le décret présidentiel « Addressing Egregious Actions of the Republic of South Africa », signé le 7 février 2025 par Donald Trump, suspend l'aide américaine à l'Afrique du Sud et instaure une voie de réfugié prioritaire pour les Afrikaners qui s'estiment victimes de « discrimination raciale sanctionnée par l'État », notamment via la loi sud-africaine sur l'expropriation foncière. Les deux principales organisations afrikaners, AfriForum et Solidarity, ont publiquement refusé l'offre (« nous ne voulons pas partir ailleurs », a déclaré le président d'AfriForum Kallie Kriel), mais le programme s'est poursuivi sans elles : les 59 premiers réfugiés sont arrivés le 12 mai 2025. Selon des chiffres du gouvernement américain cités par Reuters, environ 6 000 Sud-Africains blancs avaient été admis fin avril 2026, alors que le plafond annuel des admissions de réfugiés était fixé à 7 500 places pour l'année budgétaire 2026, le plus bas jamais fixé ; une décision présidentielle du 21 mai 2026 l'a relevé à 17 500. Environ 8 200 Afrikaners avaient manifesté un intérêt indépendant pour le programme.",
    legalStatus:
      "Programme fédéral américain en vigueur, mis en œuvre par le Département d'État et le DHS ; contesté politiquement par le gouvernement sud-africain (« ironique de réserver un statut de réfugié à un groupe qui reste parmi les plus favorisés économiquement du pays », a réagi le ministère sud-africain des Affaires étrangères) mais non soumis à un contentieux judiciaire connu à ce jour.",
    source: {
      name: 'PassBlue — Cracks Are Showing in Trump\'s Special "Refugee" Program for Afrikaners',
      url: 'https://passblue.com/2026/05/10/cracks-are-showing-in-trumps-special-refugee-program-for-afrikaners/',
      accessedOn: '2026-09-09',
    },
  },
  {
    id: 'compact-magazine-allemagne',
    title: "Allemagne : la Cour administrative fédérale annule l'interdiction du magazine Compact, jugée disproportionnée",
    countries: ['DE'],
    date: '2025-06-24',
    summary:
      "Le magazine Compact, dirigé par Jürgen Elsässer et régulièrement décrit par les autorités allemandes comme un « porte-voix central de l'extrémisme de droite », avait été interdit avec effet immédiat le 16 juillet 2024 par la ministre fédérale de l'Intérieur Nancy Faeser, en vertu de la loi sur les associations. La Cour administrative fédérale (Bundesverwaltungsgericht) a suspendu l'interdiction dès août 2024 le temps de la procédure, avant de l'annuler définitivement le 24 juin 2025. Les juges ont reconnu que les contenus de Compact — dont la description des personnes migrantes comme citoyens de seconde zone — portaient atteinte à la dignité humaine et aux principes démocratiques, et que la ligne éditoriale du magazine rejoignait étroitement le concept de « remigration » porté par l'activiste identitaire autrichien Martin Sellner ; ils ont toutefois jugé l'interdiction totale disproportionnée au regard de la liberté d'expression et de la presse garantie par l'article 5 de la Loi fondamentale, y compris pour des publications jugées hostiles à l'ordre libéral.",
    legalStatus:
      "Interdiction annulée définitivement par la Cour administrative fédérale le 24 juin 2025 ; le magazine Compact peut de nouveau être publié et diffusé légalement en Allemagne.",
    source: {
      name: 'JURIST — Germany federal court lifts ban on right-wing Compact magazine',
      url: 'https://www.jurist.org/news/2025/06/germany-federal-court-lifts-ban-on-right-wing-compact-magazine/',
      accessedOn: '2026-09-09',
      note: "Chiffres d'admission et relèvement du plafond : Reuters, 26 mai 2026, repris par TimesLIVE (https://www.timeslive.co.za/news/world/2026-05-26-trump-raises-refugee-cap-to-admit-more-white-south-africans/), consulté le 2026-10-21. PassBlue n'a pas pu être revérifié le 21 octobre 2026 (vérification anti-robot).",
    },
  },
  {
    id: 'uk-hotels-asile-protestations',
    title: "Royaume-Uni : la vague de manifestations contre les hôtels accueillant des demandeurs d'asile s'étend à tout le pays",
    countries: ['GB'],
    date: '2026-08-28',
    summary:
      "Déclenchée par une série de rassemblements devant le Bell Hotel d'Epping (Essex) à partir du 13 juillet 2025 — après qu'un demandeur d'asile hébergé dans cet hôtel a été inculpé d'agressions sexuelles sur une femme et une adolescente, faits pour lesquels il a été reconnu coupable le 4 septembre 2025 —, la contestation contre l'hébergement de demandeurs d'asile en hôtel s'est étendue à l'ensemble du Royaume-Uni. Plusieurs rassemblements ont donné lieu à des violences et à des arrestations. Ils ont été organisés ou rejoints par divers groupes, dont Reform UK, Britain First, UKIP, Homeland Party et Patriotic Alternative. L'organisation antiraciste HOPE not hate dit avoir recensé au moins 251 rassemblements dans 77 localités entre juin et décembre 2025, avec des points chauds à Londres, Epping, Norwich, Altrincham et sur la côte sud.",
    legalStatus:
      "Le conseil du district d'Epping Forest a obtenu de la Haute Cour, le 19 août 2025, une injonction provisoire imposant de cesser l'hébergement de demandeurs d'asile au Bell Hotel ; la Cour d'appel l'a annulée le 29 août, et la Haute Cour a refusé une injonction définitive le 11 novembre 2025. Plusieurs autres conseils, dont les douze dirigés par Reform UK, ont annoncé vouloir mettre fin à cet hébergement dans leurs hôtels.",
    source: {
      name: "Wikipedia — United Kingdom anti-immigration protests (2025–present)",
      url: "https://en.wikipedia.org/wiki/United_Kingdom_anti-immigration_protests_(2025%E2%80%93present)",
      accessedOn: "2026-10-21",
      note: "Décompte des rassemblements : HOPE not hate, organisation antiraciste, « State of Hate 2026: A Year of Anti-Migrant Protests » (https://hopenothate.org.uk/state-of-hate-2026-anti-migrant-protests/), consulté le 2026-10-21.",
    },
  },
  {
    id: 'afd-saxe-anhalt-record',
    title: "Allemagne : l'AfD arrive en tête de l'élection régionale de Saxe-Anhalt avec 43,8 % des voix",
    countries: ['DE'],
    date: '2026-09-06',
    summary:
      "L'AfD remporte l'élection régionale de Saxe-Anhalt du 6 septembre 2026 avec 43,8 % des voix et 39 sièges sur 83, loin devant la CDU (17,2 %). C'est le meilleur score du parti dans une élection régionale. Avec le BSW (5,3 %), il disposerait arithmétiquement d'une majorité absolue de 44 sièges.",
    legalStatus: 'Résultat électoral publié le 6 septembre 2026.',
    source: {
      name: "ZDFheute — Wahl in Sachsen-Anhalt : AfD liegt klar vor CDU",
      url: 'https://www.zdfheute.de/politik/deutschland/landtagswahl-sachsen-anhalt-wahlergebnisse-cdu-afd-schulze-siegmund-100.html',
      accessedOn: '2026-10-20',
      note: "Une version antérieure de cette actualité donnait 44,4 % à l'AfD et 18,3 % à la « CDU/CSU », d'après un article publié avant la fin du dépouillement, et citait un sondage national INSA de septembre qui n'a pu être retrouvé : ces éléments ont été corrigés ou retirés.",
    },
  },
  {
    id: 'suisse-referendum-10-millions',
    title: "Suisse : l'initiative de l'UDC « Pas de Suisse à 10 millions ! » rejetée par 54,8 % des votants",
    countries: ['CH'],
    date: '2026-06-14',
    summary:
      "Portée par l'UDC (SVP) sous le nom « Pas de Suisse à 10 millions ! (initiative pour la durabilité) », l'initiative populaire proposait d'inscrire dans la Constitution suisse l'obligation de ne pas dépasser 10 millions de résidents permanents avant 2050 — la population du pays étant passée de 7,3 millions en 2002 (date de l'accord de libre circulation avec l'UE) à plus de 9 millions en 2025. Son adoption aurait potentiellement contraint le gouvernement à dénoncer cet accord. Soumise au vote le 14 juin 2026 dans le cadre du système de démocratie directe suisse, l'initiative a été rejetée par 54,8 % des votants. Le clivage entre villes et campagnes est net : le « oui » l'emporte dans une dizaine de cantons, dont Appenzell Rhodes-Intérieures (65,9 %), Schwytz (63,1 %) et Uri (59,9 %), tandis que tous les cantons romands la rejettent.",
    legalStatus:
      "Initiative rejetée par le peuple suisse le 14 juin 2026 ; sans suite constitutionnelle. L'accord de libre circulation UE-Suisse reste inchangé.",
    source: {
      name: 'SWI swissinfo.ch — Swiss voters reject proposal to cap population at ten million',
      url: 'https://www.swissinfo.ch/eng/votes/swiss-voters-reject-proposal-to-cap-population-at-ten-million/91548146',
      accessedOn: '2026-09-09',
      note: "Nom officiel de l'initiative, pourcentage définitif et résultats cantonaux : RTS (https://www.rts.ch/info/suisse/2026/article/l-initiative-udc-pas-de-suisse-a-10-millions-rejetee-a-54-5-29273820.html), consulté le 2026-10-05.",
    },
  },
  {
    id: 'remigration-summit-portugal',
    title: '« Remigration Summit » : 500 militants identitaires venus d\'Europe et d\'Amérique du Nord se réunissent au Portugal',
    countries: ['PT'],
    date: '2026-05-30',
    summary:
      "Le 30 mai 2026, l'activiste identitaire autrichien Martin Sellner a organisé à Figueira da Foz (Portugal) la deuxième édition du « Remigration Summit », rassemblant environ 500 à 600 participants venus de toute l'Europe ainsi que des États-Unis et du Canada — militants de partis d'extrême droite, figures du mouvement identitaire et sympathisants du concept de « remigration ». La présence remarquée de Gregory Bovino, ancien haut responsable de la patrouille frontalière américaine (US Border Patrol) sous l'administration Trump, a suscité une controverse particulière aux États-Unis, où plusieurs médias ont interrogé la nature de ses liens avec le mouvement identitaire européen.",
    legalStatus:
      "Événement privé tenu légalement au Portugal ; aucune procédure judiciaire connue à son encontre à ce jour, contrairement à la réunion de Potsdam de novembre 2023 qui avait suscité une intense controverse politique en Allemagne.",
    source: {
      name: 'NPR — What was Gregory Bovino doing at a \'remigration\' conference in Portugal?',
      url: 'https://www.npr.org/2026/06/05/nx-s1-5844714/gregory-bovino-attended-remigration-conference-2026',
      accessedOn: '2026-09-09',
    },
  },
];
