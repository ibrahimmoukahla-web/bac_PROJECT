import { Search } from "@mui/icons-material";
import React, { useState } from "react";
import { RiSearchLine } from "react-icons/ri";
import LanguageSetting from "./LanguageSetting";
import { VscBellDot } from "react-icons/vsc";
import { VscBell } from "react-icons/vsc";
import MediaControlCard from "./Card";
import BasicCard from "./card2";

export default function HomeDash() {
const [search, setSearch]=useState("")
  return (
    <div>
        {/* nav bar  */}
      <div className="Nav-bar">
        {/* search area */}
        <div className="search">
          <RiSearchLine />
          <input type="text"  value={search} placeholder="Search lessons, subjects..." onChange={(e)=>setSearch(e.target.value)}/>
        </div>
        {/*--end --  search area */}

        <LanguageSetting/>
        <button style={{backgroundColor:"inherit" ,border:"none"}}><VscBellDot className="icon_s"/></button>


      </div>
      {/* --end nav bar */}


      <div className="maineHomeDashboard">
        <MediaControlCard/>
        <BasicCard/>

      </div>

    </div>
  );
}
