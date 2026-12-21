import { Link } from "react-router-dom";
import "./NotFound.css";


function NotFound() {
    return (
        <section className="not-found">
            <h1 className="not-found__title">Not Found 404</h1>
            <Link to="/" className="not-found__link-to">Volver a inicio</Link>
        </section>
    );
}
export default NotFound;