import {configureStore} from "@reduxjs/toolkit"
import CartReducer from '../redux/Cartslice'

const store=configureStore({
    reducer:{
           cart:CartReducer
    }
})

export default store