import React from "react";
import JourneyDesignedForSuccesss from "../../assets/JourneyDesignedForSuccess.png";
import { useTranslation } from 'react-i18next';

export default function JourneyDesignedForSuccess() {
  const { t } = useTranslation();
  return (
    <section id="how-it-works">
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
        <div style={{ width: "70%" }}>
          <img
            src={JourneyDesignedForSuccesss}
            alt="Img pc"
            style={{
              width: "80%",
              alignSelf: "flex-end",
              borderRadius: "16px",
              boxShadow: "4px 4px 6px #84848441, 0px 10px 20px #00000023",
            }}
          />
        </div>
        <div style={{ minWidth: "40%" }}>
          
          <h1 style={{ lineHeight: "45px" }}>{t("A Journey Designed for Success")}</h1>
          <p style={{ margin: "30px 0" }}>
            {t("We don't just give you resources; we guide you through a structured path from day one until the final exam.")}
          </p>

          {/* ============================================================= */}
        <div style={{display:"flex",flexDirection:"column",gap:"24px"}}>
        {/* =============|| Assessment||============ */}

          <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
            {/* =====||left side||===== */}
            <h2
              style={{
                color: "rgba(84, 84, 84, 0.45)",
                fontWeight: "bold",
                fontSize: "32px",
                
              }}
            >
              01
            </h2>
       

            <div>
              <div>
                <h2
                  style={{
                    color: "rgba(13, 14, 16, 0.9)",
                    fontWeight: "600",
                    fontSize: "24px",
                    
                     margin:"0"
                  }}
                >
                  Assessment
                </h2>
                <p>{t("Start with a diagnostic test to map your knowledge.")}</p>
              </div>

            </div>

          </div>
        {/* =============||  --end -- Assessment||============ */}

    {/* =============||  Daily Training||============ */}

          <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
         
            <h2
              style={{
                color: "rgba(84, 84, 84, 0.45)",
                fontWeight: "bold",
                fontSize: "32px",
              }}
            >
              02
            </h2>
      
    

            <div>
              <div>
                <h2
                  style={{
                    color: "rgba(13, 14, 16, 0.9)",
                    fontWeight: "600",
                    fontSize: "24px",
                    margin:"0"
                  }}
                >
                  {t("Daily Training")}
                </h2>
                <p>{t("Focus on specific modules with AI guidance.")}</p>
              </div>

            
            </div>
          </div>
            {/* =============||  --end -- Daily Training||============ */}
            {/* =============||   Mastery||============ */}

          <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          
            <h2
              style={{
                color: "rgba(84, 84, 84, 0.45)",
                fontWeight: "bold",
                fontSize: "32px",
              }}
            >
              03
            </h2>
           

          

            <div>
              <div>
                <h2
                  style={{
                    color: "rgba(13, 14, 16, 0.9)",
                    fontWeight: "600",
                    fontSize: "24px",
                    margin:"0"
                  }}
                >
                  {t("Mastery")}
                </h2>
                <p>{t("Consolidate learning through deep-dive sessions.")}</p>
              </div>

            </div>
          </div>
        {/* =============||  --end -- Mastery||============ */}
            </div>
        </div>
      </div>
    </section>
  );
}
