import { useTranslation } from 'react-i18next';


export default function Curve() {
  const { t } = useTranslation();
  return (
   <section id='FAQ'>

    <div className='container' style={{color: "#F6F7F9FF", fontFamily:"Tohoma",  borderRadius:"20px", background: "linear-gradient(105deg, #4f46e5ff 0%, #04b6d4ff 100%)",display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "20px" ,padding:"40px 10px 40px 10px"  ,marginBottom:"56px"}}>

        <h1 style={{color: "#F6F7F9FF",margin:"0" ,fontStyle:"italic", fontFamily:"Tohoma"}}>{t("Stay Ahead of the Curve")}</h1> 
        <p>{t("Get weekly BAC tips and platform updates directly in your inbox.")}</p>
    
    <div style={{display:"flex", gap:"10px"}}>
        <input type="text" name="" id=""className="textbox" placeholder={t("Enter your email")} />
        <button className="button">{t("Subscribe Now")}</button>

    </div>
    <p style={{fontSize:"12px", color: "rgba(246, 247, 249, 0.6)"}}>{t("Join 12,000+ students already receiving our weekly updates.")}</p>
    </div>
    </section>
  )
}

