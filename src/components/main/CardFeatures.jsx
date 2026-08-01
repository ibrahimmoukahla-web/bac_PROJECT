
export default function CardFeatures({title, icon , children}) {
  return (
    <div style={{minWidth:"200px",borderRadius:"12px ",padding:"29px 0px 20px 10px ", margin:"auto", width:"30%", display:"flex",flexDirection:"column", gap:"10px",boxShadow:" 2px 2px 2px rgba(0,0,0,0.15)"}}>
{icon}
<h3>{title}</h3>
<p>{children}</p>
    </div>
  )
}
