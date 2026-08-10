import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { SlashIcon } from "lucide-react"
import { Link } from "react-router";

interface Breadcrumbs {
    label: string;
    to: string;
}

interface Props {
    paginaActual: string,
    breadcrumbs?: Breadcrumbs[]
}

export const CustomBreadcrumbs = ( props: Props ) => {

    const {paginaActual, breadcrumbs=[]} = props;

    //console.log('paginaActual ' + paginaActual);
    //console.log('breadcrumbs ' + breadcrumbs);

    return (
        <Breadcrumb className="my-5">
            <BreadcrumbList>
                <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                        <Link to="/">Inicio</Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>
                

                { breadcrumbs.map( (crumb) => {
                    return (
                        <div className="flex items-center" key={crumb.label}>
                            <BreadcrumbSeparator>
                                <SlashIcon></SlashIcon>
                            </BreadcrumbSeparator>
                            <BreadcrumbItem>
                                <BreadcrumbLink asChild>
                                    <Link to={crumb.to}>{crumb.label}</Link>
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                        </div>
                    );
                } ) }

                <BreadcrumbItem>
                    <BreadcrumbPage>
                        {paginaActual}
                    </BreadcrumbPage>
                </BreadcrumbItem>
                
            </BreadcrumbList>
        </Breadcrumb>
    )
}