import React from "react";
import { FaRegCheckCircle } from "react-icons/fa";
import ImglivePreview from "../../assets/ImglivePreview.png";

export default function LivePreview() {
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
            Live Preview
          </div>
            <h1 style={{lineHeight:"45px"}}>Your Learning Command Center</h1>
            <p style={{margin:"30px 0"}}>Experience a dashboard designed for focus. Everything you need for your BAC preparation is organized, accessible, and optimized for your success.</p>
            <ul style={{display:"flex",flexDirection:"column"}}>
                <li style={{color:"black",fontWeight:"545"}}><FaRegCheckCircle className="icon_check"/>Daily goal tracking to keep you motivated</li>
            <li style={{color:"black",fontWeight:"545"}}><FaRegCheckCircle className="icon_check"/>One-click access to your personalized AI tutor</li>
            <li style={{color:"black",fontWeight:"545"}}><FaRegCheckCircle className="icon_check"/>Subject-specific performance breakdowns</li>
            <li style={{color:"black",fontWeight:"545"}}><FaRegCheckCircle className="icon_check"/>Mobile-optimized for learning on the go</li>
            </ul>


        </div>

        <div style={{ width: "70%" , minWidth:"50%",display:"flex", justifyContent:"center"}}>
            <img src={ImglivePreview} alt="Img pc"  style={{  width:"80%" , alignSelf:"flex-end" , borderRadius:"30px" , boxShadow:"4px 4px 6px #84848441, 0px 10px 20px #00000023"}}/>
        </div>
      </div>
    </section>
  );
}

// /* Tag */
// .tag {
//   position: absolute;
//   top: 99px;
//   left: 120px;
//   width: 106px;
//   height: 20px;
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   font-family: Inter;
//   font-size: 12px;
//   line-height: 20px;
//   font-weight: 400;
//   opacity: 1;
// }
// /* Tag - Item */
// .tag .tag-item {
//   height: 20px;
//   padding-left: 6px;
//   padding-right: 6px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   border-radius: 9999px;
// }
// .tag .tag-item > * {
//   padding-left: 2px;
//   padding-right: 2px;
// }
// /* Tag item 1 */
// .tag .tag-item:nth-child(1) {
//   font-family: Inter;
//   font-size: 12px;
//   line-height: 20px;
//   font-weight: 600;
//   background: #04B6D4FF;
//   border-color: #00000000;
// }
// /* Tag item 1 - Pressed */
// .tag .tag-item:nth-child(1):hover {
//   color: #FFFFFFFF;
//   background: #424955FF;
// }
// /* Tag item 1 - Pressed */
// .tag .tag-item:nth-child(1):hover:active {
//   color: #FFFFFFFF;
//   background: #323842FF;
// }
// /* Tag item 1 - Pressed */
// .tag .tag-item:nth-child(1):disabled {
//   color: #FFFFFFFF;
//   background: #565E6CFF;
// }
