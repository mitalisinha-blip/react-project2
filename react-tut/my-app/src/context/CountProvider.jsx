// import React from 'react'
import { createContext, useState } from 'react'

export const counterContext = createContext(null);

const CountProvider = ({ children }) => {

    const [count, setCount] = useState(0);

    return (
        <counterContext.Provider value={{ count, setCount }}>{children}</counterContext.Provider>
    )
}

export default CountProvider
