import React from 'react'
import AccordionSummary from '@mui/material/AccordionSummary';
import { Accordion, AccordionDetails, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { useTranslation } from 'react-i18next';
export default function AccordingFAQ({title ,children}) {
  const id = React.useId();
  const { t, i18n } = useTranslation();
  
  return (
        <Accordion style={{borderRadius:"12px" , boxShadow:"0px 0px 5px rgba(0,0,0,0.15)" ,background: "#F6F7F9FF", border:"DFE1E4FF 1px solid",fontStyle:"italic", fontFamily:"Tohoma"}} >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel1-content`}
          id={`${id}-panel1-header`}
        >
          <Typography component="span" style={{ fontStyle:"italic", fontFamily:"Tohoma", fontWeight:"550"}}>{t(title)}</Typography>
        </AccordionSummary>
        <AccordionDetails>
          {t(children)}
        </AccordionDetails>
      </Accordion>
  )
}
