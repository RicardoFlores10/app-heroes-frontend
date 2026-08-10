import {
    Search,
    Filter,
    SortAsc,
    Grid,
    Plus
} from "lucide-react";
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useRef } from "react";
import { useSearchParams } from "react-router";
import { Slider } from "@/components/ui/slider";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export const BuscarControl = () => {

    //const [txtInput, setTxtInput] = useState('');

    const [ buscarParams, setBuscarParams ] = useSearchParams();
    const txtInput = useRef<HTMLInputElement>( null );

    const parmControlesAvanzados = buscarParams.get('control') ?? '';
    const parmFuerza = Number( buscarParams.get('fuerza') ?? '0' );

    const setQueryParams = (nombre:string, valor:string) => {
        setBuscarParams( (prev) => {
            prev.set( nombre, valor);
            return prev;
        } );
    }

    return (
        <>
            <div className="flex flex-col lg:flex-row gap-4 mb-8">
                {/* Search */}
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input placeholder="Search heroes, villains, powers, teams..." className="pl-12 h-12 text-lg bg-white" 
                        ref={txtInput} 
                        defaultValue={ buscarParams.get('nombre')?? '' } 
                        onKeyDown={ (e) => {
                            if(e.key === 'Enter') {
                                alert(txtInput.current?.value);
                                const nombre = txtInput.current?.value ?? '';
                                /*setBuscarParams( (prev) => {
                                    prev.set( 'nombre', nombre);
                                    return prev;
                                } );*/
                                 setQueryParams('nombre', nombre);
                            }
                        } }/>
                </div>

                {/* Action buttons */}
                <div className="flex gap-2">
                    <Button variant={parmControlesAvanzados === 'avanzados' ? 'default' : 'outline'} className="h-12" 
                        onClick={ () => {
                            if(parmControlesAvanzados === 'avanzados') {
                                //setQueryParams('control', '');
                                
                                setBuscarParams( (prev) => {
                                    prev.delete('control');
                                    return prev;
                                } );
                                return;

                            } else{
                                setQueryParams('control', 'avanzados');
                                return;
                            }
                        } }>
                        <Filter className="h-4 w-4 mr-2" />
                        Filters
                    </Button>

                    <Button variant="outline" className="h-12">
                        <SortAsc className="h-4 w-4 mr-2" />
                        Sort by Name
                    </Button>

                    <Button variant="outline" className="h-12">
                        <Grid className="h-4 w-4" />
                    </Button>

                    <Button className="h-12">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Character
                    </Button>
                </div>
            </div>

            <Accordion type="single" collapsible value={parmControlesAvanzados}>
                <AccordionItem value="avanzados">
                    <AccordionTrigger>Filtros avanzados</AccordionTrigger>
                    <AccordionContent>
                         <div className="bg-white rounded-lg p-6 mb-8 shadow-sm border">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-semibold">Advanced Filters</h3>
                                <Button variant="ghost">Clear All</Button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Team</label>
                                    <div className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                        All teams
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Category</label>
                                    <div className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                        All categories
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Universe</label>
                                    <div className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                        All universes
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Status</label>
                                    <div className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                        All statuses
                                    </div>
                                </div>
                            </div>
                            <div className="mt-4">
                                <label className="text-sm font-medium">Minimum Strength: {parmFuerza}/10</label>
                                <Slider defaultValue={[parmFuerza]} max={10} step={1} 
                                onValueChange={ (valor) => {
                                    setQueryParams( 'fuerza', valor[0].toString() );
                                    return;
                                } }/>
                            </div>
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>

           
        </>
    );
}