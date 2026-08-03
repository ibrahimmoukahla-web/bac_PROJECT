import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function LanguageSetting() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
  }, [i18n.language]);
  console.log(i18n.language);
  return (
    <div className="LanguageSetting">
      <button
        className={i18n.language == "ar" ? "lan selected" : "lan"}
        onClick={() => {
          i18n.changeLanguage("ar");
        }}
      >
        AR
      </button>
      <button
        className={i18n.language == "fr" ? "lan selected" : "lan"}
        onClick={() => {
          i18n.changeLanguage("fr");
        }}
      >
        FR
      </button>
      <button
        className={i18n.language == "en" ? "lan selected" : "lan"}
        onClick={() => {
          i18n.changeLanguage("en");
        }}
      >
        EN
      </button>
    </div>
  );
}
