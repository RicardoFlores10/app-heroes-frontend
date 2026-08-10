import { Outlet } from "react-router";

export const AdminLayout = () => {
    return (
        <div className="bg-blue-500">
            <h1>AdminLayout</h1>
            <section className="mt-10">
                <Outlet></Outlet>
            </section>
        </div>
    );
}