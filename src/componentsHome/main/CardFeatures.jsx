import { useTranslation } from 'react-i18next';

export default function CardFeatures({title, icon , children}) {
      const { t } = useTranslation();
  
  return (

    <div style={{minWidth:"200px",borderRadius:"12px ",padding:"29px 0px 20px 10px ", margin:"auto", width:"30%", display:"flex",flexDirection:"column", gap:"10px",boxShadow:" 2px 2px 2px rgba(0,0,0,0.15)"}}>
{icon}
<h3>{t(title)}</h3>
<p>{t(children)}</p>
    </div>
  )
}
