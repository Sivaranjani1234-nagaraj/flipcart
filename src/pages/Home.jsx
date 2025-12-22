import React from 'react'
import Slide from './slide'
import ShortList from '../Data/ShortList.json'
import ProductCard from "../components/Productcard";
import { useState,useEffect } from 'react';
import { getFirestore,collection,getDocs} from "firebase/firestore";
import {app} from "../firebase";
// to connect the database in firebase
const db = getFirestore(app);   
import '../styles/ProductCard.css'


function Home() {
  // store the products using state
  const [products, setProducts] = useState([]);
  // useeffect -to controll the sideeffects
    // async-to fetch the datas in firestore delay when using the async and await
  useEffect(() => {
  const fetchProducts = async () => {
    const productquery = await getDocs(collection(db, "products"));
    // to convert the data into object
    const productList = productquery.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    setProducts(productList);
  };

  fetchProducts();
}, []);

   
  return (
       <div className='home'>
          <Slide/>
          <div className='short'>
          {ShortList.map(short=>(
            <div className='list'key={short.id}>
              <figure>
              <img src={short.product} alt="product" />
              <figcaption>{short.title}</figcaption>
              </figure>
            </div>
          ))}
          </div>
           <div className='product'>
             <div className="products">
                 {products.map(product => (
              <ProductCard key={product.id} product={product} />
               ))}
               </div>

           </div>
         
       </div>
  )
}

export default Home
