import React from 'react'
import logo from "../images/flipcartlogo.svg"
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
function Navbar() {
  return (
   <div>
        <img src={logo} alt="logo" />
        <div>
            <input type="text" placeholder='search for the products and more' />
        </div>
        <div>
         <ShoppingCartOutlinedIcon/>
          <FavoriteBorderIcon/>
          <div>
            <AccountCircleOutlinedIcon/>
            <button>Login</button>
          </div>
        </div>
        
       </div>
  )
}

export default Navbar