import React from 'react'
import AccordingFAQ from './AccordinFAQ'

export default function FAQ() {
  return (
  <section id='FAQ'>
    <div className='container' style={{display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "20px" , paddingTop:"40px" , paddingBottom:"40px" ,marginBottom:"56px"}}>
       
        <h1 style={{ padding:"0", margin:"0"}}>Frequently Asked Questions</h1>
        <p style={{maxWidth:"42rem", textAlign:"center"}}>Find answers to common questions about our platform.</p>
    <div className='cards' style={{display:"flex", flexDirection:"column",width:"100%", flexWrap:"wrap",gap: "20px" }}>
   <AccordingFAQ title="Is Elevate AI aligned with the official Algerian BAC program?">Yes, absolutely. Our content is curated and verified by experienced teachers who are experts in the official curriculum set by the Ministry of National Education.</AccordingFAQ>
   <AccordingFAQ title="Can I use the platform for free?">Yes, absolutely. Our content is curated and verified by experienced teachers who are experts in the official curriculum set by the Ministry of National Education.</AccordingFAQ>
   <AccordingFAQ title="Does it support all BAC streams (Scientific, Math, Literature)?">Yes, absolutely. Our content is curated and verified by experienced teachers who are experts in the official curriculum set by the Ministry of National Education.</AccordingFAQ>
   <AccordingFAQ title="Is there a mobile app available?">Yes, absolutely. Our content is curated and verified by experienced teachers who are experts in the official curriculum set by the Ministry of National Education.</AccordingFAQ>


    </div>
    
    </div>
    
    </section>
  )
}
