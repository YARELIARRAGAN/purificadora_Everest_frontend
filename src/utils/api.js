import { initialRoutes, initialCustomers } from "./initialData";

export const getRoutes = async () => {
    const savedRoutes = localStorage.getItem("routes");
    
    if(savedRoutes === null) {
        localStorage.setItem("routes", JSON.stringify(initialRoutes));
    }  
    return JSON.parse(localStorage.getItem("routes"));
        
};

export const getCustomersByRoute = async (routeId) => {
    const savedCustomers = localStorage.getItem("customers");

    if(savedCustomers === null) {
        localStorage.setItem("customers", JSON.stringify(initialCustomers));
    }

    const customersList = JSON.parse(localStorage.getItem("customers")); 
    const customersByRoute = customersList.filter((customer) => customer.routeId === routeId);
    
    return customersByRoute;

};