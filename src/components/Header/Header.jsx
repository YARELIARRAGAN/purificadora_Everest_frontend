import "./Header.css";
import logo from "../../Images/logoEverest.svg";
import  { NavLink }  from "react-router-dom";


function Header() {
    return (
        <header className="header page__section">
            <img src={logo} alt="Logotipo Everest" className="header__logo" />
            <div className="header__container">
                <NavLink to="/routes" className={({ isActive }) =>
                isActive ? "header__link-to header__link-to--active" : "header__link-to"}>Rutas</NavLink>
                <NavLink to="/customers/new" className={({ isActive }) =>
                isActive ? "header__link-to header__link-to--active" : "header__link-to"}>Nuevo cliente</NavLink>
                <p className="header__user-name">Nombre usuario</p>
                <button className="header__logout-button">Cerrar sesión</button>
            </div>
        </header>
    );
}

export default Header;