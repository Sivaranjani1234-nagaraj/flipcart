import React from 'react'
import '../styles/Footer.css'
function Footer() {
  return (
    <div className='footer'>
        <div className='aboutus'>
            <h2>About us</h2>
         <ul>
            <li>About</li>
            <li>Contact</li>
            <li>Careers</li>
            <li>Terms&Services</li>
         </ul>
        </div>
        <div className='aboutus'>
            <h2>Help</h2>
         <ul>
             <li>Payments</li>
            <li>Shipping</li>
            <li>Cancellation & Returns</li>
            <li>FAQ</li>
        </ul>
        </div>
        <div className='aboutus'>
            <h2>Categories</h2>
         <ul>
            <li>Electronics</li>
            <li>Fashion</li>
            <li>Fashion</li>
            <li>Home & Kitchen</li>
         </ul>
        </div>
        <div className='aboutus'>
            <h2>Social</h2>
         <ul>
            <li>facebook</li>
            <li>Instagram</li>
            <li>Twitter</li>
            <li>YouTube</li>
         </ul>
        </div>
        <div className='term'>
            <span>© 2025 flipkart</span>
            <span>All rights reserved</span>
        </div>
    </div>
  )
}

export default Footer