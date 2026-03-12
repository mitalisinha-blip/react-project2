import logo from './logo.svg';
import './App.css';
// import Counter from './components/Counter';
// import { counterContext } from './context/CountProvider';
import Item from './components/Item';
import Cart from './components/Cart';
import { useContext } from 'react';

function App() {

  // const counterState = useContext(counterContext);
  // console.log("counterState: ", counterState);

  return (
    <div className="App">

      {/* <h1>Count is {counterState.count}</h1>
      <Counter />
      <Counter />
      <Counter />
      <Counter /> */}
      <Item name="Macbook" price={100000} />
      <Item name="Pendrive" price={4000} />
      <Item name="Mobile" price={35000} />
      <Cart />
    </div>
  );
}

export default App;


