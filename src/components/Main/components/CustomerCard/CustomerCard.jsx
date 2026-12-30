import "./CustomerCard.css";
import { Link } from "react-router-dom";

function CustomerCard({ customer }) {

  return (
    <Link to={`/customers/${customer.id}`} className="customer-card">
      <span className="customer-card__sequence">{customer.sequenceInRoute ?? "-"}</span>
      <div className="customer-card__info">
        <h2 className="customer-card__name">{customer.name}</h2>
        <p className="customer-card__address">
          {customer.address ?? customer.descriptionAddress}
        </p>
      </div>
      <span className="customer-card__type">{customer.type}</span>
    </Link>
  );
}

export default CustomerCard;