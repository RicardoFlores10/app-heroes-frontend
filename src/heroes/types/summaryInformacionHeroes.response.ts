import type { Heroe } from "./heroe.interface";

export interface SummaryInformationResponse {
    totalHeroes:   number;
    strongestHero: Heroe;
    smartestHero:  Heroe;
    heroCount:     number;
    villainCount:  number;
}
