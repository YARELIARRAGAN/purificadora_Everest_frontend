import { Link } from "react-router-dom";
import "./RouteCard.css";

function RouteCard({ route }) {
  return (
    <Link to={`/routes/${route.id}`} className="route-card">
      <h2 className="route-card__name">{route.name}</h2>
      <p className="route-card__days">{route.visitDays.join(", ")}</p>
    </Link>
  );
}

export default RouteCard;
