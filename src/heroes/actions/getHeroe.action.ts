import { heroeApi } from "../api/heroe.api";
import type { Heroe } from "../types/heroe.interface";

const BASE_URL = import.meta.env.VITE_API_URL;

export const getHeroeAction = async ( idSlug: string ) => {
    const {data} = await heroeApi.get<Heroe>( idSlug );
    return {
        ...data, 
        image: BASE_URL + "/images/" + data.image
    };
}