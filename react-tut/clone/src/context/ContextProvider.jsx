// AuthContext.js
import React, { createContext, useContext } from 'react';

export const userContext = createContext();

const ContextProvider = ({ children }) => {
    const role = 'admin';
    const authenticated = true;
    return (
        <userContext.Provider value={{ role, authenticated }}>
            {children}
        </userContext.Provider>
    )
}
export default ContextProvider;







// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//     const currentUser = {
//         name: 'John Doe',
//         role: 'user', // change to 'admin' or 'guest'
//     };

//     return (
//         <AuthContext.Provider value={currentUser}>
//             {children}
//         </AuthContext.Provider>
//     );
// };

// export const useAuth = () => useContext(AuthContext);
