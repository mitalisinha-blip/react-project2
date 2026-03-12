import { createContext, useState } from "react";
// import React from 'react'

export const counterContext = createContext(null);

const ContextProvider = (props) => {
    const [count, setCount] = useState(0);
    return (
        <counterContext.Provider value={{ count, setCount, name: "mits" }}>{props.children}</counterContext.Provider>
    )
}

export default ContextProvider
