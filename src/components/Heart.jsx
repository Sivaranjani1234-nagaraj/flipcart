import React from 'react'
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';

 import '../styles/Heart.css'
 import { useState } from 'react';
function Heart(){
 const [heart ,setHeart]=useState(false)
 function handlelike(){
  
    setHeart(!heart)
 }
 
  return (
     
    <div className={heart?"heart1":"like"}>
      <div className='hearts'>
      {heart? <FavoriteIcon onClick={handlelike}/>:
               <FavoriteBorderOutlinedIcon onClick={handlelike} />
            }
              
            
            </div>
           
   
    </div>
     
  )
}

export default Heart
