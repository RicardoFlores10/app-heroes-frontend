import { CustomJumbotrom } from "@/components/custom/CustomJumbotrom";
import { HeroeStatus } from "@/heroes/components/HeroeStatus";
import { BuscarControl } from "./ui/BuscarControl";
import { useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getHeroesFiltroAction } from "@/heroes/actions/getHeroesFiltro.action";
import { HeroeGrid } from "@/heroes/components/HeroeGrid";


export const BuscarPage = () => {

    const [searchParams] = useSearchParams();

    const name = searchParams.get('nombre') ?? '';
    const strength = searchParams.get('fuerza') ?? undefined;
    
    const {data:heroes =[]} = useQuery( {
        queryKey: ['search', {
            name, strength
        }],        
        queryFn: () => {
            return getHeroesFiltroAction( {name, strength} );
        },
        staleTime: 1000 * 6 * 5

    } );

    console.log(heroes);

    return (
        <>
            <CustomJumbotrom titulo="BUSCAR" descripcion="Investiga sobre tu heroe favorito..."></CustomJumbotrom>    
            <HeroeStatus></HeroeStatus>
            <BuscarControl></BuscarControl>
            <HeroeGrid heroesList={heroes} />
        </>
    );
}

export default BuscarPage;