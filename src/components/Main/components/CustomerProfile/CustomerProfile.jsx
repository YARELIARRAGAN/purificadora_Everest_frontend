import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import "./CustomerProfile.css";
import { getCustomerById } from "../../../../utils/api";

function CustomerProfile() {
  const [isLoading, setIsLoading] = useState(true);
  const [customer, setCustomer] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    (async () => {
      try {
        const customerData = await getCustomerById(Number(id));
        setCustomer(customerData);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [id]);

  if (isLoading) {
    return <p className="customer-profile__preloader">Cargando...</p>;
  } else if (!customer) {
    return (
      <>
        <p className="customer-profile__preloader">Cliente no existe</p>
        <Link to="/routes/" className="customer-profile__back">
          ‹ Volver a la ruta
        </Link>
      </>
    );
  };

  return (
    <section className="customer-profile">
      <Link to={`/routes/${customer.routeId}`} className="customer-profile__back">
        ‹ Volver a la ruta
      </Link>
      <h1 className="customer-profile__title">{customer.name}</h1>
      <span className="customer-profile__type">{customer.type}</span>

      <dl className="customer-profile__details">
        <div className="customer-profile__detail">
          <dt className="customer-profile__label">Dirección</dt>
          <dd className="customer-profile__value">{customer.address ?? "Sin dirección"}</dd>
        </div>
        <div className="customer-profile__detail">
          <dt className="customer-profile__label">Descripción del lugar</dt>
          <dd className="customer-profile__value">
            {customer.descriptionAddress}
          </dd>
        </div>
        <div className="customer-profile__detail">
          <dt className="customer-profile__label">Orden de visita</dt>
          <dd className="customer-profile__value">{customer.sequenceInRoute ?? "-"}</dd>
        </div>
        <div className="customer-profile__detail">
          <dt className="customer-profile__label">Notas</dt>
          <dd className="customer-profile__value">
            {customer.notes ?? "Sin anotaciones relevantes"}
          </dd>
        </div>
      </dl>

      <a
        href={`https://www.google.com/maps/search/?api=1&query=${customer.latitude},${customer.longitude}`}
        target="_blank"
        rel="noreferrer"
        className="customer-profile__map-link"
      >
        Ver en el mapa
      </a>
    </section>
  );
}
export default CustomerProfile;
