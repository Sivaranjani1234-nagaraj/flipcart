import React from 'react'
import '../styles/ProductCard.css'
import { useSelector } from 'react-redux'
function Cart() {
    const cartitems=useSelector(state=>state.cart.items)
  return (
    <div className='card'>
        {cartitems.map(item => (
          <div className='card'>
  <div key={item.id} className='cards'>
    <img src={item.image} />
    <h4>{item.title}</h4>
    <p>₹{item.price}</p>
    <p>Qty: {item.quantity}</p>
  </div>
  </div>
))}

    </div>
  )
}

export default Cart