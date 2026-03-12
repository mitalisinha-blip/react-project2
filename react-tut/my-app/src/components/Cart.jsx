import React, { useContext } from 'react'
import { CartContext } from '../context/CartProvider'

const Cart = () => {

    const cart = useContext(CartContext);

    return (
        <div className='cart'>
            <h4>Cart</h4>

            {cart && cart.item.map(item => (
                <li>{item.name} - ${item.price}</li>
            ))}

            <h5> Total bill: $</h5>
        </div>
    )
}

export default Cart
