import { LuQuote } from "react-icons/lu";
import { useTranslation } from "react-i18next";

export default function CardStudentStories({ name, ImgSrc, Bio, children }) {
  const { t } = useTranslation();
  return (
    <div
      style={{
        minWidth: "200px",
        borderRadius: "12px ",
        padding: "29px 5px 20px 10px ",
        margin: "auto",
        width: "30%",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        boxShadow: " 2px 2px 2px rgba(0,0,0,0.15)",
      }}
    >
      <LuQuote style={{ color: "#4F46E5FF ", fontSize: "25px" }} />
      <p
        style={{
          margin: "10px 0 40px 0",
          color: "black",
          fontStyle: "italic",
          fontFamily: "Tohoma",
        }}
      >
        "{t(children)}"
      </p>
      <hr
        style={{ border: "none", height: "2px", backgroundColor: "#4e46e524" }}
      />

      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <img src={ImgSrc} alt="img" style={{ width: "50px" }} />
        <div>
          <h4 style={{ fontSize: "15px", color: "black" }}>{name}</h4>
          <p style={{ fontSize: "15px" }}>{t(Bio)} </p>
        </div>
      </div>
    </div>
  );
}
