import { useQuery } from "@tanstack/react-query";
import { getHeroesByPageAction } from "../actions/getHeroesByPage.action";

export const useHeroesPaginacion = (pagina:number, limite:number, categoria:string) => {
    return useQuery( {
    queryKey: ['heroes', {pagina, limite, categoria}], 
    queryFn: () => getHeroesByPageAction(pagina, limite, categoria),
    staleTime: 1000 * 60 * 5, // 5 minutes
  } );
}