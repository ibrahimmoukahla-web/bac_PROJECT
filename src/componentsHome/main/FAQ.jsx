import React from 'react'
import AccordingFAQ from './AccordinFAQ'
import { useTranslation } from 'react-i18next';

export default function FAQ() {
    const { t } = useTranslation();
    
  
  return (


  <section id="faq">
    <div className='container' style={{display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "20px" , paddingTop:"40px" , paddingBottom:"40px" ,marginBottom:"56px"}}>
       
        <h1 style={{ padding:"0", margin:"0"}}>{t("Frequently Asked Questions")}</h1>
        <p style={{maxWidth:"42rem", textAlign:"center"}}>{t("Find answers to common questions about our platform.")}</p>
    <div className='cards' style={{display:"flex", flexDirection:"column",width:"100%", flexWrap:"wrap",gap: "20px" }}>
   <AccordingFAQ title={"How does Elevate AI help me learn?"}>Elevate AI creates personalized study plans, explains difficult topics, and provides interactive quizzes to improve your learning experience.</AccordingFAQ>
   <AccordingFAQ title={"Is Elevate AI free to use?"}>Yes. You can start with our free plan and explore the core features before upgrading.</AccordingFAQ>
   <AccordingFAQ title={"Is my data safe?"}>Absolutely. We use modern security practices to protect your personal information and learning progress.</AccordingFAQ>
   <AccordingFAQ title={"Who can use Elevate AI?"}>Elevate AI is designed for students, educators, and lifelong learners looking for a smarter way to study.</AccordingFAQ>


    </div>
    
    </div>
    
    </section>
  )
}
