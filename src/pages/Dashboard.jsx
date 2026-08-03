import React from "react";
import "../styles/Dashboard.css";
import LogoComponent from "../componentsHome/logoComponent";
import { MdOutlineDashboard } from "react-icons/md";
import { IoBookOutline } from "react-icons/io5";
import { LuCalendar } from "react-icons/lu";
import { GoTrophy } from "react-icons/go";

import { FaChartColumn } from "react-icons/fa6";
import { IoSettingsOutline } from "react-icons/io5";
import HomeDash from "../componentsDash/homeDash.jsx";
import { IoIosLogOut } from "react-icons/io";
import { Link } from "react-router-dom";

export default function Dashboard() {
  let messages =[
    {
      sender : "user",
      content:"hollo"
    },
    {
      sender : "ai",
      content:"hollo"
    }
  ]
  return (
    <div className="Dashboardcontainer">
      {/* =============================================================== */}
      <div className="leftSidebar">
        <div className="divleftSidebarTop">
          <LogoComponent />

          <Link to="/" className="divleftSidebar">
            <MdOutlineDashboard className="icon_s" />
            Dashboard
          </Link>
          <Link to="/" className="divleftSidebar">
            <IoBookOutline className="icon_s" />
            My Subjects
          </Link>
          <Link to="/" className="divleftSidebar">
            <LuCalendar className="icon_s" />
            Schedule
          </Link>
          <Link to="/" className="divleftSidebar">
            <GoTrophy className="icon_s" />
            Library
          </Link>
          <Link to="/" className="divleftSidebar">
            <FaChartColumn className="icon_s" />
            Statistics
          </Link>
          <Link to="/" className="divleftSidebar">
            <IoSettingsOutline className="icon_s" />
            Settings
          </Link>
        </div>
        <hr
          style={{
            border: "none",
            height: "2px",
            backgroundColor: "#4e46e524",
          }}
        />

        <div>
          {/*   profile */}
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              width: "200px",
              cursor: "pointer",
            }}
          >
            <img
              src={"src/assets/IMG_20260801_110326.png"}
              alt="img"
              style={{ width: "50px", alignSelf: "flex-start" }}
            />
            <div>
              <h4 style={{ fontSize: "15px", color: "black" }}>Ahmed Ben</h4>
              <p style={{ fontSize: "15px" }}> BAC Scientific</p>
            </div>
          </Link>

          {/*log out */}
          <button className="log-out">
            log out <IoIosLogOut />
          </button>
        </div>
      </div>

      {/* =============================================================== */}

      <div className="mainContent">
        <HomeDash />
      </div>

      {/* =============================================================== */}

      <div className="rightSidebar">
        {/* profile ai  */}
        <div>
          <LogoComponent />
        </div>
        {/* main chat */}
        
        <div className="mainchat">
          <div className="user">

          </div>
           <div className="ai">
            
          </div>

        </div>
        
        {/* input message  */}
        <div className="inputmessage"></div>
      </div>
    </div>
  );
}
