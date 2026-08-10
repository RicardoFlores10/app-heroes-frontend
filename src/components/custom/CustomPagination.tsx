import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { Button } from "../ui/button";
import { useSearchParams } from "react-router";

interface Props {
    totalPaginas: number;
}

export const CustomPagination = (props: Props) => {

    const { totalPaginas } = props;
    

    const [searchParams, setSearchParams] = useSearchParams();
    const queryPagina = searchParams.get('pagina') ?? '1';
    const pagina = isNaN(+queryPagina) ? 1 : +queryPagina;
    console.log('PAGINA ' + pagina);

    const handleChangePagina = (pagina:number) => {
        if(pagina < 1 || pagina > totalPaginas) {
            return;
        }
        searchParams.set( 'pagina', pagina.toString() );
        setSearchParams(searchParams);
    }
    

    return (
        <div className="flex items-center justify-center space-x-2">
            <Button variant="outline" size="sm" disabled={pagina === 1} onClick={ () => handleChangePagina(pagina-1) }>
                <ChevronLeft className="h-4 w-4" />
                Anterior
            </Button>

            {
                Array.from( {length: totalPaginas} ).map( (_, index) => {
                    return (
                        <Button key={index} variant={pagina === (index+1) ? 'default' : 'outline'} size="sm"
                            onClick={ () => handleChangePagina(index+1) }> {index+1} </Button>
                    )
                } )
            }
            <Button variant="ghost" size="sm" disabled>
                <MoreHorizontal className="h-4 w-4" />
            </Button>

            <Button variant="outline" size="sm" disabled={pagina === totalPaginas} onClick={ () => handleChangePagina(pagina+1) }>
                Siguiente
                <ChevronRight className="h-4 w-4" />
            </Button>
        </div>
    );
}