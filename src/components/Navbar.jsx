import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import "../styles/navbar.css"
import ButtonDropdown from "./buttondropdown";
function Navbar() {
  return (
    <header className="navbar">
       < div className="container" style={{  alignItems: 'center' , display: 'flex' , justifyContent: 'space-between'  }}>
    
       <div className="brand">
  <div className="logo">
    <SchoolRoundedIcon className="icon" />
  </div>
       </div>

        <h1 className="title"><a href="#">Elevate AI</a></h1>
        <ul>
            <li><a href="#Features">Features</a></li>
            <li><a href="#">How it works</a></li>

            <li><a href="#">Testimonials</a></li>

            <li><a href="#">Pricing</a></li>

        </ul>
        <div className="end_container">
           <ButtonDropdown />
          <button className="login">Get Started</button>

        
       </div>
       </div>
    </header>
  )
}

export default Navbar