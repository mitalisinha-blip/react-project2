import React from 'react'
import { useContext } from 'react'
import { counterContext } from '../context/CountProvider'

const Counter = () => {

    const counterCont = useContext(counterContext);

    return (
        <div>
            <button onClick={() => counterCont.setCount(counterCont.count + 1)}>Increment</button>
            <button onClick={() => counterCont.setCount(counterCont.count - 1)}>Decrement</button>
        </div>
    )
}

export default Counter
