import Navbar from "../components/Navbar";
import Main from "../components/Main";
import "../styles/styleCommon.css"
import Footer from "../components/Footer";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LogIn from "./LogIn";

export default function Home() {
  return (
    <div style={{  minHeight: '100vh'  , width: '100%' , backgroundColor: '#f6f9f6' }}>
      <Navbar/>
      <hr style={{ border: 'none', height: '2px', backgroundColor: '#4e46e524' }} />
      
  <BrowserRouter> 

 <Routes>
   <Route path="/" element={<Main/>} />
   <Route path="/login" element={<LogIn/>} />
 </Routes>
 </BrowserRouter>

     
      <hr style={{ border: 'none', height: '2px', backgroundColor: '#4e46e524' }} />
      <Footer/>

    </div>
  )
}
