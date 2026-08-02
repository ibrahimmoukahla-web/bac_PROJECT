import React from "react";
import { FaRegCheckCircle } from "react-icons/fa";
import ImglivePreview from "../../assets/ImglivePreview.png";
import { useTranslation } from 'react-i18next';

export default function LivePreview() {
  const { t } = useTranslation();
  return (
    <section id="LivePreview">
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "20px",
          paddingTop: "40px",
          paddingBottom: "40px",
          marginBottom: "56px",
        }}
      >
        <div style={{minWidth: "40%" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: "12px",
              fontWeight: "400",
              borderRadius: "9999px",
              background: "#04B6D4FF",
              borderColor: "#00000000",
              width: "fit-content",
              padding: "0px 5px",
              letterSpacing: "1px",
            
            }}
          >
            {t("See the Platform in Action")}
          </div>
            <h1 style={{lineHeight:"45px"}}>{t("Your Learning Command Center")}</h1>
            <p style={{margin:"30px 0"}}>{t("Experience a dashboard designed for focus. Everything you need for your BAC preparation is organized, accessible, and optimized for your success.")}</p>
            <ul style={{display:"flex",flexDirection:"column"}}>
                <li style={{color:"black",fontWeight:"545"}}><FaRegCheckCircle className="icon_check"/>{t("Daily goal tracking to keep you motivated")}</li>
            <li style={{color:"black",fontWeight:"545"}}><FaRegCheckCircle className="icon_check"/>{t("One-click access to your personalized AI tutor")}</li>
            <li style={{color:"black",fontWeight:"545"}}><FaRegCheckCircle className="icon_check"/>{t("Subject-specific performance breakdowns")}</li>
            <li style={{color:"black",fontWeight:"545"}}><FaRegCheckCircle className="icon_check"/>{t("Mobile-optimized for learning on the go")}</li>
            </ul>


        </div>

        <div style={{ width: "70%" , minWidth:"50%",display:"flex", justifyContent:"center"}}>
            <img src={ImglivePreview} alt="Img pc"  style={{  width:"80%" , alignSelf:"flex-end" , borderRadius:"30px" , boxShadow:"4px 4px 6px #84848441, 0px 10px 20px #00000023"}}/>
        </div>
      </div>
    </section>
  );
}

