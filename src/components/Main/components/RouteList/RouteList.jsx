import { useState, useEffect } from "react";
import "./RouteList.css";
import { getRoutes } from "../../../../utils/api.js";
import RouteCard from "../RouteCard/RouteCard.jsx";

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
            <ul className="route-list__list">
                {
                 routes.map((route) => {
                    return <li key={route.id} className="route-list__route">
                        <RouteCard route={route}/>
                        </li>
                 } )  
                }
            </ul>
        </section>
    );
}
export default RouteList;