import React from 'react'
import "../../styles/styleCommon.css"
import { IoMdTrendingUp } from "react-icons/io";
import { IoBookOutline } from "react-icons/io5";
import { FaRegStar } from "react-icons/fa";
import { PiLightning } from "react-icons/pi";
import { useTranslation } from 'react-i18next';

export default function Rate() {
  const { t } = useTranslation();
  return (
    
    <div className='container' style={{display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "20px" , paddingTop:"40px" , paddingBottom:"40px"}}>
        <p>{t("Trusted by students across Algeria")}</p>
        <div style={{ display: "flex", gap: "40px", width:"100%", justifyContent:"center" , alignItems:"center"}}>
            <div  className='part_rate'><IoMdTrendingUp className='iconfeat'/><h3>98%</h3><p style={{fontSize:"12px" , textTransform:"uppercase",textAlign:"center"}}>{t("Success Rate")}</p></div>
            <div className='part_rate'><IoBookOutline className='iconfeat' /><h3>120k+</h3><p style={{fontSize:"12px" , textTransform:"uppercase",textAlign:"center"}}>{t("Lessons Completed")}</p></div>
            <div className='part_rate'><FaRegStar className='iconfeat'/><h3>4.9/5</h3><p style={{fontSize:"12px" , textTransform:"uppercase",textAlign:"center"}}>{t("Student Rating")}</p></div>
            <div className='part_rate'><PiLightning className='iconfeat' /><h3>24/7</h3><p style={{fontSize:"12px" , textTransform:"uppercase",textAlign:"center"}}>{t("AI Support")}</p></div>
        </div>
    </div>
   
  )
}
