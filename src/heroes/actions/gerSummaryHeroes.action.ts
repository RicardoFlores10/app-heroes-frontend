import { heroeApi } from "../api/heroe.api"
import type { SummaryInformationResponse } from "../types/summaryInformacionHeroes.response";

 export const getSummaryHeroesAction = async () => {
    const {data} = await heroeApi.get<SummaryInformationResponse>( '/summary' );
    return data;
 }