import "./Header.css";
import logo from "../../Images/logoEverest.svg";
import  { Link }  from "react-router-dom";

function Header() {
    return (
        <header className="header page__section">
            <img src={logo} alt="Logotipo Everest" className="header__logo" />
            <div className="header__container">
                <Link to="/" className="header__link-to" >Rutas</Link> 
                <Link to="/" className="header__link-to" >Nuevo cliente</Link> 
                <p className="header__user-name">Nombre usuario</p>
                <button className="header__logout-button">Cerrar sesión</button>
            </div>
        </header>
    );
}

export default Header;