import React from "react";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import { FaChartColumn } from "react-icons/fa6";
export default function LogoComponent() {
  return (
  
      <div style={{ display: "flex", alignItems: "center", gap: "10px" , alignSelf:"flex-start" }}>
        <div
          style={{
            marginRight: "10px",
            padding: "0",
            width: "36px",
            height: "36px",
            background:
              " linear-gradient(135deg, #4F46E5FF 0%, #04B6D4FF 100%)",
            borderRadius: "9999px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <SchoolRoundedIcon
            style={{ width: "25px", height: "25px", color: "#F6F7F9FF" }}
          />
        </div>
        <h1 style={{ fontSize: "1.25rem", fontWeight: "700" }}>
          <a href="#">Elevate AI</a>
        </h1>
        </div>
  );
}
