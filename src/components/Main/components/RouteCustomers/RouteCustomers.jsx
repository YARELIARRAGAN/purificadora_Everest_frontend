import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./RouteCustomers.css";
import { getCustomersByRoute } from "../../../../utils/api";

function RouteCustomers() {
  const [customersInRoute, setCustomersInRoute] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    (async () => {
      try {
        const routeCustomersData = await getCustomersByRoute(Number(id));
        setCustomersInRoute(routeCustomersData);
      } catch (error) {
        console.error(error);
      }
    })();
  }, [id]);

  return (
    <section className="route-customers">
      <h1 className="route-customers__title">Clientes de la ruta</h1>
      <ul className="route-customers__list list">
        {customersInRoute.map((customer) => {
          return <li key={customer.id} className="route-customers__customer">
            <p className="route-customers__name">
                {customer.name}  
            </p>
          </li>;
        })}
      </ul>
    </section>
  );
}
export default RouteCustomers;
