
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Trend from './components/Trend';
import {  Routes, Route } from "react-router-dom";
import About from './components/About';
import Shop from './components/Shop' ;
import Footer from './components/Footer';
import Login from './Auth/Login';
import Signup from './Auth/Signup';


function App() {

 
  return (
    <div className="App">

       <Navbar/>
    
     <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />}/>
    
      <Route path='/trend' element={<Trend/>}/>
      <Route path='/shop' element={<Shop/>}/>
      <Route path='/login' element={<Login />}/>
      <Route path='/signup' element={<Signup/>}/>

      </Routes>


      
      <br></br>
      <br></br>
     
      
      <Footer />

    </div>
  );
}

export default App;
