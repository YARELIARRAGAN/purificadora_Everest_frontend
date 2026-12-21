import "./Main.css";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import CustomerProfile from "./components/CustomerProfile/CustomerProfile";
import NewCustomer from "./components/NewCustomer/NewCustomer";
import RouteCustomers from "./components/RouteCustomers/RouteCustomers";
import RouteList from "./components/RouteList/RouteList";
import NotFound from "./components/NotFound/NotFound";

function Main() {
    return (
        <main className="main page__section">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/routes" element={<RouteList />} />
                <Route path="/routes/:id" element={<RouteCustomers />} />
                <Route path="/customers/new" element={<NewCustomer />} />
                <Route path="customers/:id" element={<CustomerProfile />} />
                <Route path="/*" element={<NotFound />} />
            </Routes>

        </main>
    );
}

export default Main;