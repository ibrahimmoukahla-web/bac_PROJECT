import React from "react";
import CardPropriety from "./cardPropriety";
import { LuShieldCheck } from "react-icons/lu";
import { PiLightning } from "react-icons/pi";
import { FaUserGroup } from "react-icons/fa6";
import { TbWorld } from "react-icons/tb";
import propImg from "../../assets/propImg.jpg";
import { MdKeyboardArrowRight } from "react-icons/md";
import { useTranslation } from 'react-i18next';

export default function Proprietary() {
  const { t } = useTranslation();
  return (
    <section id="LivePreview">
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          gap: "20px",
          paddingTop: "40px",
          paddingBottom: "40px",
          marginBottom: "56px",
        }}
      >
        <div
          style={{
            minWidth: "40%",
            display: "flex",
            flexWrap: "wrap",
            gap: "15px",
          }}
        >
          <CardPropriety
            icon={
              <LuShieldCheck
                style={{ fontSize: "33px", color: "#4F46E5FF " }}
              />
            }
            title="Verified Content"
          >
            {" "}
            Curated by top Algerian teachers.
          </CardPropriety>
          <CardPropriety
            icon={
              <PiLightning style={{ fontSize: "33px", color: "#4F46E5FF " }} />
            }
            title="Instant Feedback"
          >
            {" "}
            No more waiting for corrections.
          </CardPropriety>
          <CardPropriety
            icon={
              <FaUserGroup style={{ fontSize: "33px", color: "#4F46E5FF " }} />
            }
            title="Community Support"
          >
            {" "}
            Learn with peers across the nation.
          </CardPropriety>
          <CardPropriety
            icon={<TbWorld style={{ fontSize: "33px", color: "#4F46E5FF " }} />}
            title="Multi-Language"
          >
            {" "}
            Bilingual learning at your fingertips.
          </CardPropriety>
        </div>

        <div
          style={{
            width: "70%",
            minWidth: "50%",
            display: "flex",
            flexDirection: "column",
              padding:"0 0 0 30px"
            // alignItems: "center",
          }}
        >
          <h1>{t("Advanced Tech for Real Success")}</h1>
          <p style={{ margin: "0px 0 40px 0" }}>
            {t("We leverage state-of-the-art LLMs trained specifically on educational datasets to ensure accuracy, relevance, and pedagogical quality.")}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "10px"}}>
            <img
              src={propImg}
              alt="img"
              style={{ width: "50px", borderRadius: "12px" }}
            />
            <div>
              <h4 style={{ fontSize: "15px", color: "black" , lineHeight:"15px"}}>
                {t("Proprietary AI Engine")}
              </h4>
              <p style={{ fontSize: "15px" }}>
                {t("Tailored for the Algerian BAC curriculum structure.")}
              </p>
            </div>
          </div>
          <a href="#"style={{display:"flex", alignItems:"center", gap:"10px" , color:"#4F46E5FF" , margin:"30px 0"}}>Learn more about our technology <MdKeyboardArrowRight/> </a>
        </div>
      </div>
    </section>
  );
}
