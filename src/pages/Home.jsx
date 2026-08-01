import Navbar from "../components/Navbar";
import Main from "../components/Main";
import "../styles/styleCommon.css"

export default function Home() {
  return (
    <div style={{  minHeight: '100vh'  , width: '100%' , backgroundColor: '#f6f9f6' }}>
      <Navbar/>
      <hr style={{ border: 'none', height: '2px', backgroundColor: '#4e46e524' }} />
      <Main/>
    </div>
  )
}
