import "../styles/main.css";
import graduImg from"../assets/graduImg.png"
import { BsStars } from "react-icons/bs";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Rate from "./main/Rate";
import Features from "./main/Features";
import LivePreview from "./main/LivePreview";
import JourneyDesignedForSuccess from "./main/JourneyDesignedForSuccess";
import StudentStories from "./main/StudentStories";
import Proprietary from "./main/Proprietary";
import IMG_20260801_110326 from "../assets/IMG_20260801_110326.png";
import IMG_20260801_110214 from "../assets/IMG_20260801_110214.png";

import women from "../assets/women.png";
import FAQ from "./main/FAQ";
import Curve from "./main/Curve";
import Footer from "./Footer";
import { useTranslation } from 'react-i18next';


export default function Main() {
  const { t } = useTranslation();
  return (
    <div
    
      style={{
        background: "linear-gradient(90deg, #4e46e500 0%, #443cd71f 100%)",
        width: "100%",
      }}
    >
      <div
        className="container"
        style={{ flexwrap: "wrap", paddingTop: "56px", backgroundColor: "transparent" ,marginBottom:"56px" }}
      >
        <div style={{ minWidth: "50%",maxWidth:"80%"}}>
          {/* =========|| New: AI Tutoring 2.0 is live  ||============*/}
          <div className="container1">
            <BsStars
              style={{
                color: "#4F46E5",
                width: "20px",
                height: "20px",
                marginLeft: "10px",
              }}
            />
            <span
              style={{
                fontFamily: "Inter",
                fontSize: "14px",
                lineHeight: "20px",
                fontWeight: "500",
                color: "#4F46E5FF",
                marginLeft: "10px",
                textTransform: "uppercase",
              }}
        
            >
              {t("New: AI Tutoring 2.0 is live")}
            </span>
          </div>
          {/* =========||--end -- New: AI Tutoring 2.0 is live  ||============*/}

          <h1 className="text">{t("Master Your BAC with AI-Driven Excellence")}</h1>
          <p className="description">
            {t("Personalized learning paths tailored specifically for Algerian students. Achieve your academic dreams with Elevate AI.")}
          </p>

          {/*=============||    button container ||================ */}
          <div style={{ display: "flex", gap: "10px" , marginTop:"24px" , marginBottom:"20px"}}>
          <button className="get-started">
            {t("Get Started Free")} <ArrowForwardIcon />
          </button>
          <button className="learn-more">{t("See How It Works")}</button>
          </div>
          <div style={{display:"flex",alignItems:"center" }}>
            <div style={{display:"flex", position:"relative", width:"130px" ,height:"60px"}}>
              <img src={IMG_20260801_110214} alt="manimg" style={{
                width:"60px", position:"absolute",zIndex:"1" ,top:"0"
              }} />
              <img src={women} alt="manimg" style={{
                width:"60px",position:"absolute" ,left:"39px", zIndex:"0"
              }} />
              <img src={IMG_20260801_110326} alt="manimg" style={{
                width:"60px",position:"absolute",left:"69px"
              }} />

            </div>
            <h5><span style={{ fontWeight: "900",color:"black" }}>50k+</span> {t("students already joined")}</h5>
          </div>

        </div>
        {/* ============|| container 50% right || ==============*/}
        <div className="img1" style={{ minWidth: "50%" , backgroundColor:"transparent" , display:"flex" , justifyContent:"flex-end" , alignItems:"center"}}>
          <img src={graduImg} alt="Graduation"  style={{  width:"80%" , alignSelf:"flex-end" , borderRadius:"30px" , boxShadow:"4px 4px 6px #00000041, 0px 10px 20px #00000023"}}/>

        </div>

      
      </div>
      <hr style={{ border: 'none', height: '2px', backgroundColor: '#4e46e524' }} />
      <Rate />
      <Features/>
      <hr style={{ border: 'none', height: '2px', backgroundColor: '#4e46e524' }} />
      <LivePreview/> 
      <hr style={{ border: 'none', height: '2px', backgroundColor: '#4e46e524' }} />
      <JourneyDesignedForSuccess/>
      <hr style={{ border: 'none', height: '2px', backgroundColor: '#4e46e524' }} />
            <StudentStories/>
      <hr style={{ border: 'none', height: '2px', backgroundColor: '#4e46e524' }} />
<Proprietary/>
      <hr style={{ border: 'none', height: '2px', backgroundColor: '#4e46e524' }} />
        <FAQ/>
      <hr style={{ border: 'none', height: '2px', backgroundColor: '#4e46e524' }} />
      <Curve/>
      <Footer/>
    </div>
  );
}