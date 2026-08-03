
import CardFeatures from './CardFeatures'

import { BsBullseye } from "react-icons/bs";
import { BiComment } from "react-icons/bi";
import { FaChartColumn } from "react-icons/fa6";
import { FaRegCheckCircle } from "react-icons/fa";
import { TbWorld } from "react-icons/tb";
import { VscLightbulbSparkle } from "react-icons/vsc";
import { useTranslation } from 'react-i18next';

export default function Features() {
  const { t } = useTranslation();
  return (
    
    <section id="features">
    <div className='container' style={{display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "20px" , paddingTop:"40px" , paddingBottom:"40px" ,marginBottom:"56px"}}>
        <div style={{display: "flex", alignItems: "center",color: "rgb(43, 86, 167)",background: "#DEE1E6FF",border: " 2px solid rgb(98, 130, 185)",borderRadius:"30px", fontSize:"10px"}}>
            Platform Features
        </div>
        <h1 style={{ padding:"0", margin:"0"}}>{t("Why Choose Elevate AI?")}</h1>
        <p style={{maxWidth:"42rem", textAlign:"center"}}>{t("Our platform combines advanced artificial intelligence with the Algerian curriculum to provide the ultimate study companion.")}</p>
    <div className='cards' style={{display:"flex",width:"100%", flexWrap:"wrap"}}>
        <CardFeatures title={"Personalized Study Plans"} icon={<BsBullseye style={{color:"#4F46E5FF ", fontSize:"25px"}}/>}>AI algorithms analyze your strengths and weaknesses to create a custom path just for you.</CardFeatures>
        <CardFeatures title={"Interactive AI Tutoring"} icon={<BiComment style={{color:"#4F46E5FF ", fontSize:"25px"}}/>}>Get instant explanations for complex concepts in Math, Physics, Philosophy, and more.</CardFeatures>
        <CardFeatures title={"Progress Analytics"} icon={<FaChartColumn style={{color:"#4F46E5FF ", fontSize:"25px"}}/>}>Visualize your growth with detailed dashboards that show exactly where you stand.</CardFeatures>
        <CardFeatures title={"Exam Simulations"} icon={<FaRegCheckCircle style={{color:"#4F46E5FF ", fontSize:"25px"}}/>}>Real-time exam practice with questions modeled after the latest Algerian BAC standards.</CardFeatures>
        <CardFeatures title={"Multilingual Support"} icon={<TbWorld style={{color:"#4F46E5FF ", fontSize:"25px"}}/>}>Learn effortlessly in English, French, or Arabic with seamless transitions.</CardFeatures>
        <CardFeatures title={"Smart Resource Library"} icon={<VscLightbulbSparkle style={{color:"#4F46E5FF ", fontSize:"25px"}}/>}>Access thousands of curated summaries, exercises, and past exam papers.</CardFeatures>

    </div>
    
    </div>
    
    </section>
  )
}
