import { Card, CardHeader, CardTitle } from "@/components/ui/card";

interface Props {
    titulo: string;
    icono: React.ReactNode;
    children: React.ReactNode;
}

export const HeroeStatusCard = (props: Props) => {

    const { titulo, icono, children} = props;

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{titulo}</CardTitle>
                {icono}
            </CardHeader>
            {children}
            
        </Card>
    );
}