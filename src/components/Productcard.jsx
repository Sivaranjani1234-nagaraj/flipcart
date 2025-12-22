import React from 'react'
import Heart from './Heart'
import { addToCart } from '../redux/Cartslice'
import { useDispatch } from "react-redux";
import '../styles/ProductCard.css'
function Productcard({ product }) {
   const dispatch=useDispatch()
   const handlecart=()=>{
    dispatch(addToCart(product));
    alert("your product was add")
   }
  return (
    <div className="card">
      <div className='cards'>
      <figure>
        <Heart />
        <img src={product.image} alt={product.title} />
        <figcaption>{product.title}</figcaption>
        <p>₹{product.price}</p>
        <button onClick={handlecart}>Add to cart </button>
      </figure>
      </div>
    </div>
  )
}

export default Productcard
