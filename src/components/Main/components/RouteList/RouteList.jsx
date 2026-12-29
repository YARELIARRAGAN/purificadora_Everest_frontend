import { useState, useEffect } from "react";
import "./RouteList.css";
import { getRoutes } from "../../../../utils/api.js";

function RouteList() {
    const [routes, setRoutes ] = useState([]);

    useEffect(() => {
        (async () => {
            try {
            const routesData = await getRoutes();
            setRoutes(routesData);
            } catch (error) {
            console.error(error); 
            }
        })();
    }, []);

    console.log(routes);
    return (
        <section className="route-list">
            <h1 className="route-list__title">Todas las rutas</h1>
        </section>
    );
}
export default RouteList;