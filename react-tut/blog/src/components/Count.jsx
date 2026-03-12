import { useContext } from 'react';

import { counterContext } from '../context/ContextProvider';

const Count = () => {

    const cntrContext = counterContext();
    // const { count, setCount } = useContext(counterContext);

    // console.log("counter", count)
    return (
        <div>
            <button onClick={() => cntrContext.setCount(counterContext.count + 1)}>Increment</button>
            <button onClick={() => cntrContext.setCount(counterContext.count - 1)}>Decrement</button>
        </div>
    )
}

export default Count
