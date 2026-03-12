
import './App.css';
import React from 'react';
import Item from './components/Item';
import Cart from './components/Cart';

function App() {

  return (

    <div className="App">
      <Item name="mackbook" price={10000} />
      <Item name="Pendrive" price={4000} />
      <Item name="Mobile" price={3500} />
      <Cart />
    </div>

  );
}

export default App;
