
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { BrowserRouter,Router,Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Home'
import Header from './Header'
import Footer from './Footer'
import Aboutus from './Aboutus'
import Services from './Services'
import Contactus from './Contactus'

function App() {
 
  return (
    <BrowserRouter>

    <Header/>
    <Routes>
       <Route path='/' element={<Home/>}></Route>
        <Route path='/aboutus' element={<Aboutus/>}></Route>
          <Route path='/services' element={<Services/>}></Route>
          <Route path='/contactus' element={<Contactus/>}></Route>
    
       
    </Routes>
    
    <Footer/>
   
      </BrowserRouter>
  );
}

export default App
