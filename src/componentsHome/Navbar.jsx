import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import "../styles/navbar.css";
import ButtonDropdown from "./buttondropdown";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div
        className="container"
        style={{
          alignItems: "center",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <div className="brand">
          <div className="logo">
            <SchoolRoundedIcon className="icon" />
          </div>
        </div>

        <h1 className="title">
          <a href="#">Elevate AI</a>
        </h1>
        <ul className="nav-links">
          <li>
            <a href="#features">{t("features")}</a>
          </li>
          <li>
            <a href="#how-it-works">{t("how it works")}</a>
          </li>

          <li>
            <a href="#reviews">{t("reviews")}</a>
          </li>

          <li>
            {" "}
            <a href="#faq">{t("faq")}</a>
          </li>
        </ul>
        <div className="end_container">
          <ButtonDropdown />
          <button className="login">{t("Get Started")}</button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
