import React from 'react'
import CardStudentStories from "../main/cardStudentStories.jsx"
import IMG_20260801_110407 from "../../assets/IMG_20260801_110407.png";
import IMG_20260801_110214 from "../../assets/IMG_20260801_110214.png";
import IMG_20260801_1404110 from "../../assets/IMG_20260801_1404110.png";
import { useTranslation } from 'react-i18next';


export default function StudentStories() {
  const { t } = useTranslation();
  return (
    <section id="reviews">
    <div className='container' style={{display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "20px" , paddingTop:"40px" , paddingBottom:"40px" ,marginBottom:"56px"}}>
        <div style={{display: "flex", alignItems: "center",color: "rgb(43, 86, 167)",background: "#DEE1E6FF",border: " 2px solid rgb(98, 130, 185)",borderRadius:"30px", fontSize:"10px"}}>
            {t("What Students Say")}
        </div>
        <h1 style={{ padding:"0", margin:"0"}}>{t("What Our Students Say")}</h1>
        <p style={{maxWidth:"42rem", textAlign:"center"}}>{t("Join thousands of successful BAC graduates who used Elevate AI to reach their goals.")}</p>
    <div className='cards' style={{display:"flex",width:"100%", flexWrap:"wrap"}}>
        <CardStudentStories ImgSrc={IMG_20260801_110407} name='Sara B.' Bio='BAC Literature Stream'  >AI algorithms analyze your strengths and weaknesses to create a custom path just for you.</CardStudentStories>
        <CardStudentStories ImgSrc={IMG_20260801_110214} name='Yassine M.' Bio='BAC Technical Stream'  >Get instant explanations for complex concepts in Math, Physics, Philosophy, and more.</CardStudentStories>
        <CardStudentStories ImgSrc={IMG_20260801_1404110} name='asma K.' Bio='BAC Scientific Stream'  >Visualize your growth with detailed dashboards that show exactly where you stand.</CardStudentStories>
     

    </div>
    
    </div>
    
    </section>
  )
}
