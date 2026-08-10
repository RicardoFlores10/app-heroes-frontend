import { useQuery } from "@tanstack/react-query";
import { getSummaryHeroesAction } from "../actions/gerSummaryHeroes.action";

export const useHeroesSummary = () => {
    return useQuery( {
          queryKey: ['summary-informacion'],
          queryFn: getSummaryHeroesAction,
          staleTime: 1000 * 60 * 5
      } );
}