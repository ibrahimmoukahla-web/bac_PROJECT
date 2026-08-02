
import { useEffect, useState } from 'react';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import { Button } from '@mui/material';
import { useTranslation } from 'react-i18next';
export default function ButtonDropdown() {
    const [isOpen, setIsOpen] = useState(false);
    const {i18n}=useTranslation();
    const buttonlanguage = {
        ar:"Ar",
        fr:"Fr",
        en:"En",
    }
    useEffect(() => {
        document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
      }, [i18n.language]);
  return (
    <div className="language">
        <LanguageRoundedIcon className="language_icon" />
             <span>{buttonlanguage[i18n.language]}</span>
   
        <Button variant="text" className="language_button" sx={{
            width:"20px",
            minWidth:"0",
            marginLeft:"5px",
            height:"20px",
        }}  onClick={() => {
            setIsOpen(!isOpen);

        }}> <KeyboardArrowDownRoundedIcon />
        </Button>
        {isOpen && (
            <ul className="language_dropdown">
                <li onClick={()=>{i18n.changeLanguage("en")
                    setIsOpen(false)
                }}>EN</li>
                <li onClick={()=>{i18n.changeLanguage("fr")
                    setIsOpen(false)
                }}>FR</li>
                <li onClick={()=>{i18n.changeLanguage("ar")
                    setIsOpen(false)
                }}>AR</li>
            </ul>
        )}
          
          
          </div>
  )
}
