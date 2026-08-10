import type { Heroe } from "./heroe.interface";

export interface HeroesResponse {
    total:  number;
    pages:  number;
    heroes: Heroe[];
}

