import React, { useContext } from 'react'
import { CartContext } from '../context/CartProvider'



const Item = (props) => {

    const cart = useContext(CartContext);
    console.log("cart is inspected", cart);

    return (

        <div className='item-card'>
            <h3>{props.name}</h3>
            <p>{props.price}</p>
            <button onClick={(item) => cart.setItem([
                ...cart.item,
                { name: props.name, price: props.price }
            ])}>Add to Cart</button>
        </div>

    )
}

export default Item
