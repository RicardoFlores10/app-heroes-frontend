import { use, useMemo } from "react"
import { useSearchParams } from "react-router"
import {
  Filter,
  Heart
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CustomJumbotrom } from "@/components/custom/CustomJumbotrom"
import { HeroeStatus } from "@/heroes/components/HeroeStatus"
import { HeroeGrid } from "@/heroes/components/HeroeGrid"
import { CustomPagination } from "@/components/custom/CustomPagination"
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs"
import { useHeroesSummary } from "@/heroes/hooks/useHeroesSummary"
import { useHeroesPaginacion } from "@/heroes/hooks/useHeroesPaginacion"
import { HeroesFavoritosContext } from "@/heroes/context/HeroesFavoritosContext"


//import Image from "next/image"

export const HomePage = () => {

  const {favoritos, favoritosCount} = use(HeroesFavoritosContext);

  const [searchParams, setSearchParams] = useSearchParams();
  console.log(searchParams.get("tab"));
  
  const tabActiva = searchParams.get("tab") ?? 'todos';
  const tabSeleccionado = useMemo( () => {
    const tabsValidos = ['todos', 'favoritos', 'heroes', 'villanos'];
    return tabsValidos.includes( tabActiva ) ? tabActiva : 'todos';
  }, [tabActiva] );

  const pagina = searchParams.get("pagina") ?? '1';
  const limite = searchParams.get("limite") ?? '5';
  const categoria = searchParams.get("categoria") ?? 'all';

  //const [tabActiva, setTabActiva] = useState<'todos' | 'favoritos' | 'heroes' | 'villanos'>( 'todos' );

  /*useEffect( () => {
    getHeroesByPageAction().then( (response) => {  
    } )
  }, []);*/
  /*const {data: heroesResponse} = useQuery( {
    queryKey: ['heroes', 'pagina', pagina], 
    queryFn: () => getHeroesByPageAction(+pagina, +limite),
    staleTime: 1000 * 60 * 5, // 5 minutes
  } );*/
   const {data:heroesResponse} = useHeroesPaginacion(+pagina, +limite, categoria)

  const { data:summary } = useHeroesSummary();
  console.log( summary );
  

  return (
    <>
      
        {/* Header */}
        <CustomJumbotrom titulo="UNIVERSO HEROES" descripcion="Descubre informacion de tus heroes..."></CustomJumbotrom>

        {/* Breadcrumb */}
        <CustomBreadcrumbs paginaActual="Buscador" 
          breadcrumbs={[{label: 'Home2', to: '/'},{label: 'Home3', to: '/'}]}
          ></CustomBreadcrumbs>

        {/* Stats Dashboard */}
        <HeroeStatus></HeroeStatus>

        {/* Controls */}
        {/* Advanced Filters */}
        {/* <BuscarControl></BuscarControl> */}

        {/* Tabs */}
        <Tabs value={tabSeleccionado} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="todos" onClick={ () => {
              setSearchParams( (prev) => {
                prev.set('tab', 'todos');
                prev.set('categoria', 'all');
                prev.set('pagina', '1');
                return prev;
              } );
            
             } }>Todos ({summary?.totalHeroes})</TabsTrigger>
            <TabsTrigger value="favoritos" className="flex items-center gap-2" onClick={ () => {
              setSearchParams( (prev) => {
                prev.set('tab', 'favoritos');
                return prev;
              } );
            
             } }>
              <Heart className="h-4 w-4" />
              Favorites ({favoritosCount})
            </TabsTrigger>
            <TabsTrigger value="heroes" onClick={ () => {
              setSearchParams( (prev) => {
                prev.set('tab', 'heroes');
                prev.set('categoria', 'hero');
                prev.set('pagina', '1');
                return prev;
              } );
            
             } }>Heroes ({summary?.heroCount})</TabsTrigger>
            <TabsTrigger value="villanos" onClick={ () => {
              setSearchParams( (prev) => {
                prev.set('tab', 'villanos');
                prev.set('categoria', 'villain');
                prev.set('pagina', '1');
                return prev;
              } );
            
             } }>Villanos ({summary?.villainCount})</TabsTrigger>
          </TabsList>
          <TabsContent value='todos'>
            <h1>Todos</h1>
            {/* Grid de Heroes */}
            <HeroeGrid heroesList={heroesResponse?.heroes ?? []}></HeroeGrid>
          </TabsContent>
          <TabsContent value='favoritos'>
            
            <HeroeGrid heroesList={favoritos}></HeroeGrid>
          </TabsContent>
          <TabsContent value='heroes'>
            <h1>Heroes</h1>
            <HeroeGrid heroesList={heroesResponse?.heroes ?? []}></HeroeGrid>
          </TabsContent>
          <TabsContent value='villanos'>
            <h1>Villanos</h1>
            <HeroeGrid heroesList={heroesResponse?.heroes ?? []}></HeroeGrid>
          </TabsContent>
        </Tabs>

        {/* Results info */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <p className="text-gray-600">Showing 6 of 16 characters</p>
            <Badge variant="secondary" className="flex items-center gap-1">
              <Filter className="h-3 w-3" />
              Filtered
            </Badge>
          </div>
        </div>

        

        {/* Pagination 
        <h1>{heroesResponse?.pages}</h1>*/}
        {tabSeleccionado !== 'favoritos' && <CustomPagination totalPaginas={heroesResponse?.pages ?? 1}></CustomPagination> }
        
      
    </>
  )
}
