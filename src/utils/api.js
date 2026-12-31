import { initialRoutes, initialCustomers } from "./initialData";

const MAX_POSITION_IN_ROUTE = 1000;

function localStorageData (list, initialData ) {
    const savedData = localStorage.getItem(`${list}`);

    if(savedData === null) {
        localStorage.setItem(`${list}`, JSON.stringify(initialData));
    }

    const dataList = JSON.parse(localStorage.getItem(`${list}`));
    return dataList;
};

export const getRoutes = async () => {
   return localStorageData("routes", initialRoutes);
};

export const getCustomersByRoute = async (routeId) => {
   
    const customerList = localStorageData("customers", initialCustomers);

    const customersByRoute = customerList.filter((customer) => customer.routeId === routeId);
    const customersInOrder = customersByRoute.sort((a, b) => 
     (a.sequenceInRoute ?? MAX_POSITION_IN_ROUTE) - (b.sequenceInRoute ?? MAX_POSITION_IN_ROUTE)
    );
    
    return customersInOrder;

};

export const getCustomerById = async (customerId) => {
  
    const customerList = localStorageData("customers", initialCustomers);

    const customer = customerList.find((customer) => customer.id === customerId);
    return customer;
    
};

export const addNewCustomer = async (customerData) => {
    const customerList = localStorageData("customers", initialCustomers);
    const customer = {
        ...customerData, 
        id: customerList.length + 1, 
        registrationDate: new Date().toISOString(),
        creatorUserId: 1,
        isActive: true,
    };

    customerList.push(customer);
    localStorage.setItem("customers", JSON.stringify(customerList));
    return customer; 
};

export const getCustomers = async () => {
    return localStorageData("customers", initialCustomers);
};