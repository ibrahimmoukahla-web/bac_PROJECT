import Navbar from "../componentsHome/Navbar";
import Main from "../componentsHome/Main";
import "../styles/styleCommon.css"
import Footer from "../componentsHome/Footer";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LogIn from "./LogIn";
import SignUp from "./SignUp";

export default function Home() {
  return (
    <div style={{  minHeight: '100vh'  , width: '100%' , backgroundColor: '#f6f9f6' }}>
      <Navbar/>
      <hr style={{ border: 'none', height: '2px', backgroundColor: '#4e46e524' }} />
      
  <BrowserRouter> 

 <Routes>
   <Route path="/" element={<Main/>} />
   <Route path="/login" element={<LogIn/>} />
   <Route path="/signup" element={<SignUp/>} />
 </Routes>
 </BrowserRouter>

     
      <hr style={{ border: 'none', height: '2px', backgroundColor: '#4e46e524' }} />
      <Footer/>

    </div>
  )
}
