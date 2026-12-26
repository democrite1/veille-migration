import type { Pair } from '../index';

// Parties whose name on the site is French or carries a French gloss (lot 13,
// G42), with the usual English name. Every other name is the party's own, the
// same in both languages, so a missing pair here is not an error.
export const PARTY_NAMES_EN: Pair[] = [
  ["Ελληνική Λύση (Solution grecque)", "Ελληνική Λύση (Greek Solution)"],
  ["Νίκη (Victoire / NIKI)", "Νίκη (Victory / NIKI)"],
  ["Σπαρτιάτες (Spartiates / Spartans)", "Σπαρτιάτες (Spartans)"],
  ["Възраждане (Renaissance / Vazrazhdane)", "Възраждане (Revival / Vazrazhdane)"],
  ["Domovinski pokret (Mouvement de la patrie)", "Domovinski pokret (Homeland Movement)"],
  ["Hrvatski suverenisti (Souverainistes croates)", "Hrvatski suverenisti (Croatian Sovereignists)"],
  ["Mi Hazánk Mozgalom (Notre Patrie)", "Mi Hazánk Mozgalom (Our Homeland Movement)"],
  ["Miðflokkurinn (Parti du centre)", "Miðflokkurinn (Centre Party)"],
  ["Nacionālā apvienība (Alliance nationale)", "Nacionālā apvienība (National Alliance)"],
  ["Prawo i Sprawiedliwość (PiS — Droit et Justice)", "Prawo i Sprawiedliwość (PiS — Law and Justice)"],
  ["Parti populaire du Canada (PPC)", "People's Party of Canada (PPC)"],
  ["Parti républicain (GOP) — administration Trump", "Republican Party (GOP) — Trump administration"],
  ["Union démocratique du centre (UDC / SVP)", "Swiss People's Party (SVP / UDC)"],
];
