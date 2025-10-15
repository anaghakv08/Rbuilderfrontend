import React from 'react'
import { FaEnvelope, FaPhone, FaWhatsapp, FaInstagram, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <>
      <footer
      style={{
        backgroundColor: '#2652e4ff',
        color: "#fff",
        textAlign: "center",
        padding: "20px 10px",
        
      }}
    >
     
      <h3>Contact Us</h3>
      <p>
        <FaEnvelope /> rbuilder@gmail.com
      </p>
      <p>
        <FaPhone /> 9087654321
      </p>

     
      <h4 style={{ marginTop: "20px" }}>Connect with Us</h4>
      <div style={{ fontSize: "24px", marginTop: "10px", gap: "15px", display: "inline-flex" }}>
        <FaWhatsapp />
        <FaInstagram />
        <FaLinkedin />
      </div>

      
      <p style={{ marginTop: "20px"}}>
        Designed & built with  using React
      </p>
    </footer>




      
    
    </>
  )
}

export default Footer
