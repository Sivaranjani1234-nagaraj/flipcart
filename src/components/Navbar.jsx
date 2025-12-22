import React from 'react'
import { Link } from 'react-router-dom';
import logo from "../images/flipcartlogo.svg"
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import './Navbar.css'
function Navbar() {
  return (
   <div className='nav'>
    <div className='logo'>
        <img src={logo} alt="logo" />
        </div>
        <div className='search'>
            <input type="text" placeholder='search for the products and more' />
        </div>
        <div className='cart'>
         <Link to='/Cart'><ShoppingCartOutlinedIcon/></Link>
          <FavoriteBorderIcon/>
          
        </div>
        <div className='login'>
            <AccountCircleOutlinedIcon/>
            <button>Login</button>
          </div>
       </div>
  )
}

export default Navbar