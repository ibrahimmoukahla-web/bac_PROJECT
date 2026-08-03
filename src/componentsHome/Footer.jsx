// import "../styles/footer.css";

import { useEffect, useState } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaXTwitter,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
  FaArrowUp,
} from "react-icons/fa6";
import { useTranslation } from 'react-i18next';


function Footer() {
  const { t } = useTranslation();
  const backToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <footer className="footer">
      <div className="container" style={{ display: "flex", flexWrap: "wrap" }}>
        <div className="footer-grid">
          {/* ================= LEFT ================= */}

          <div className="footer-about">
            <div className="footer-logo">
              <div className="logo-circle">AI</div>

              <h2>Elevate AI</h2>
            </div>

            <p>
              {t("Empowering students with AI-powered learning experiences. Study smarter, improve faster, and unlock your full potential with personalized guidance.")}
            </p>

            
          </div>

          {/* ================= PRODUCT ================= */}

          <div className="footer-column">
            <h3>{t("Product")}</h3>

            <a href="#features">{t("Features")}</a>

            <a href="#how-it-works">{t("How It Works")}</a>

            <a href="#reviews">{t("Student Stories")}</a>

            <a href="#faq">{t("FAQ")}</a>
          </div>

          {/* ================= COMPANY ================= */}

          <div className="footer-column">
            <h3>{t("Company")}</h3>

            <a href="#">{t("About Us")}</a>

            <a href="#">{t("Contact")}</a>

            <a href="#">{t("Privacy Policy")}</a>

            <a href="#">{t("Terms of Service")}</a>
          </div>

          {/* ================= CONTACT ================= */}

          <div className="footer-column">
            <h3>{t("Contact")}</h3>

            <div className="contact-item">
              <FaEnvelope />

              <span>hello@elevateai.com</span>
            </div>

            <div className="contact-item">
              <FaPhone />

              <span>+213 555 55 55 55</span>
            </div>

            <div className="contact-item">
              <FaLocationDot />

              <span>{t("Algeria")}</span>
            </div>
            <div className="social-icons">
              <a href="#">
                <FaFacebookF />
              </a>

              <a href="#">
                <FaInstagram />
              </a>

              <a href="#">
                <FaLinkedinIn />
              </a>

              <a href="#">
                <FaGithub />
              </a>

              <a href="#">
                <FaXTwitter />
              </a>
            </div>
          </div>
        </div>
        {/* ================= NEWSLETTER ================= */}

        <div className="newsletter"  >
          <div>
            <h2>{t("Stay Updated")}</h2>

            <p>
              {t("Subscribe to receive AI news, product updates, and smart learning tips.")}
            </p>
          </div>

          <div className="newsletter-form">
            <input type="email" placeholder={t("Enter your email")} />

            <button>{t("Subscribe")}</button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{t("© 2026 Elevate AI. All rights reserved.")}</p>

          <div className="footer-links-bottom">
            <a href="#">{t("Privacy")}</a>

            <a href="#">{t("Terms")}</a>

            <a href="#">{t("Cookies")}</a>
          </div>
        </div>

        <button className={ isVisible ? "back-top visible" : "back-top" } onClick={backToTop}>
          <FaArrowUp />
        </button>
      </div>
    </footer>
  );
}

export default Footer;
