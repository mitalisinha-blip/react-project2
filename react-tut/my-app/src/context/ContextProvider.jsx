import React, { createContext } from 'react'

const userContext = createContext(null);

const ContextProvider = ({ children }) => {

    // const role = 'admin';
    // const authenticated = true;



    return (
        <div>
            <userContext.Provider value={{ role: 'admin', authenticated: true }}>
                {children}
            </userContext.Provider>
        </div>
    )
}

export default ContextProvider
