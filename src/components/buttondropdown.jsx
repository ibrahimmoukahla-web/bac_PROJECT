
import { useState } from 'react';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import { Button } from '@mui/material';
export default function ButtonDropdown() {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="language">
        <LanguageRoundedIcon className="language_icon" />
             <span>EN</span>
   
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
                <li>EN</li>
                <li>FR</li>
                <li>AR</li>
            </ul>
        )}
          
          
          </div>
  )
}
