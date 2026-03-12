import React, { useContext } from 'react'
import { useCart } from '../context/Cart'

const Item = (props) => {
    const cart = useCart();
    console.log("cart", cart);

    return (
        <div className='item-name'>
            <h5>{props.name}</h5>
            <p>Prize: ${props.price}</p>
            <button onClick={() =>
                cart.setItems([
                    ...cart.items,
                    { name: props.name, price: props.price }])}>
                Add To Cart</button>
        </div >

    )
}

export default Item
