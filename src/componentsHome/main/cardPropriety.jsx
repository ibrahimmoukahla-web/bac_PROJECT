import { useTranslation } from 'react-i18next';

export default function CardPropriety({title, icon , children}) {
  const { t } = useTranslation();
  return (
    <div style={{minWidth:"200px",borderRadius:"12px ",padding:"29px 0px 20px 10px ", margin:"auto", width:"30%", display:"flex",flexDirection:"column", gap:"10px",backgroundColor:"rgba(57, 53, 53, 0.07)"}}>
{icon}
<h3>{t(title)}</h3>
<p>{t(children)}</p>
    </div>
  )
}
