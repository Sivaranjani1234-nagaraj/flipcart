import Home from './pages/Home'
import Productcard from './components/Productcard'
import Footer from './components/Footer'
import './App.css'
import Navbar from './components/Navbar'
import {Provider} from 'react-redux'
import  store from './redux/Store'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Cart from './pages/Cart'
function App() {
  

  return (
    <>
    <Provider store={store}>
      <BrowserRouter>
      <Navbar/>
      <Home/>
      <Routes>
       
        <Route path='/cart' element={<Cart/>}/>
      </Routes>
     
     <Footer/>
      </BrowserRouter>
      
      
      
      

    </Provider>
      
    </>
  )
}

export default App
