import {
    Heart,
    Trophy,
    Users,
    Zap
} from "lucide-react";
import { CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge"
import { HeroeStatusCard } from "./HeroeStatusCard";
import { useHeroesSummary } from "../hooks/useHeroesSummary";
import { HeroesFavoritosContext } from "../context/HeroesFavoritosContext";
import { use } from "react";


export const HeroeStatus = () => {

    /*const {data: summary} = useQuery( {
        queryKey: ['summary-informacion'],
        queryFn: getSummaryHeroesAction,
        staleTime: 1000 * 60 * 5
    } );*/
     const {data:summary} = useHeroesSummary();

     const { favoritosCount } = use(HeroesFavoritosContext);

     const percentajeFavs = ((favoritosCount / (summary?.totalHeroes ?? 1)) * 100).toFixed(2);
    

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            
            <HeroeStatusCard titulo="Total de Herores" icono={<Users className="h-4 w-4 text-muted-foreground" />}>
                <CardContent>
                    <div className="text-2xl font-bold"> {summary?.totalHeroes} </div>
                    <div className="flex gap-1 mt-2">
                        <Badge variant="secondary" className="text-xs">
                            {summary?.heroCount} Heroes
                        </Badge>
                        <Badge variant="destructive" className="text-xs">
                            {summary?.villainCount} Villanos
                        </Badge>
                    </div>
                </CardContent>
            </HeroeStatusCard>

            <HeroeStatusCard titulo="Favoritos" icono={<Heart className="h-4 w-4 text-muted-foreground" />}>
                <CardContent>
                    <div className="text-2xl font-bold text-red-600">{favoritosCount}</div>
                    <p className="text-xs text-muted-foreground">{percentajeFavs}% de total</p>
                </CardContent>
            </HeroeStatusCard>

            <HeroeStatusCard titulo="Fuerza" icono={<Zap className="h-4 w-4 text-muted-foreground" />}>
                <CardContent>
                    <div className="text-2xl font-bold text-red-600"> {summary?.strongestHero.alias} </div>
                    <p className="text-xs text-muted-foreground">Fuerza: {summary?.strongestHero.strength} / 10</p>
                </CardContent>
            </HeroeStatusCard>

            <HeroeStatusCard titulo="Inteligencia" icono={<Trophy className="h-4 w-4 text-muted-foreground" />}>
                <CardContent>
                    <div className="text-2xl font-bold text-red-600"> {summary?.smartestHero.alias} </div>
                    <p className="text-xs text-muted-foreground">Inteligencia: {summary?.smartestHero.intelligence} / 10</p>
                </CardContent>
            </HeroeStatusCard>

        </div>
    );
}