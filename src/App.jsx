import { useEffect, useState } from 'react'

import './App.css'
import { BrowserRouter, Routes,Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Contact from './components/Contact';
import About from './components/About';
import Cart from './components/Cart'
import Home from './components/Home'
import ErrorPage from './components/ErrorPage';
import Footer from './components/Footer';
import DisplayProducts from './components/DisplayProducts';
import Addcart from './components/Addcart';
import {ErrorBoundary} from 'react-error-boundary';
import FallBackError from './components/FallBackError';

function App() {
  
const[addcart,setaddcart]=useState(
  ()=>{
  return JSON.parse(localStorage.getItem('addcart'))||[];
});
useEffect(()=>{
  localStorage.setItem('addcart',JSON.stringify(addcart))
},[addcart])
  return (
    <>
    <BrowserRouter>
      <Navbar addcart={addcart} />
        <Routes>
          <Route path="/Home" element={<><Home/><Footer/></>} />
          <Route path="/About" element={<><About></About><Footer/></>} />
          <Route path="/Contact" element={<><Contact/><Footer/></>} />
          <Route path="/Cart" element={<><Cart></Cart><Footer></Footer></>} >
          <Route index element={<ErrorBoundary fallback={<FallBackError/>}><DisplayProducts addcart={addcart} setaddcart={setaddcart}/></ErrorBoundary> }/>
        
          <Route path=":CategoryItems" element={<ErrorBoundary fallback={<FallBackError/>}><DisplayProducts addcart={addcart} setaddcart={setaddcart}/></ErrorBoundary>}/>
          </Route>
                   <Route path="/Addcart" element={<><Addcart  addcart={addcart} setaddcart={setaddcart} count={addcart.length} /> <Footer/></>} />

          
           <Route path="*" element={<ErrorPage/>} />
           <Route path="/" element={<Home/>} />
          
        </Routes>
       
  
      </BrowserRouter>
   
    </>
  )
}

export default App;
