interface Props {
    titulo: string;
    descripcion: string;
}

export const CustomJumbotrom = ( props: Props ) => {

    const {titulo, descripcion} = props;

    return (
        <div className="text-center mb-8">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                {titulo}
            </h1>
            <p className="text-gray-600 text-lg">{descripcion}</p>
        </div>
    );
}