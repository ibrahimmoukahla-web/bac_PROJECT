import "../styles/styleCommon.css"
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import "../styles/navbar.css"
import ButtonDropdown from "./buttondropdown";

function Navbar() {
  return (
    <header>
       < div className="container">
    
       <div className="logo">
        <SchoolRoundedIcon className="icon"/>
       </div>

        <h1 className="title"><a href="#">Elevate AI</a></h1>
        <ul>
            <li><a href="#">Features</a></li>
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