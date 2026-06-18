import React, { createContext, useContext, useState, useCallback } from "react";

// Multi-language scaffold. English is fully populated; Dhivehi is structured
// for future translation and currently falls back to English content.
const STRINGS = {
  en: {
    "nav.cta": "Get in Touch",
    "lang.note": "English",
    "footer.rights": "All rights reserved.",
    "footer.tagline": "Building. Contributing. Persevering.",
  },
  dv: {
    "nav.cta": "ގުޅުއްވާ",
    "lang.note": "ދިވެހި",
    "footer.rights": "All rights reserved.",
    "footer.tagline": "Building. Contributing. Persevering.",
  },
};

const LanguageContext = createContext({
  lang: "en",
  dir: "ltr",
  setLang: () => {},
  t: (k) => k,
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");

  const setLang = useCallback((next) => {
    setLangState(next);
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("lang", next);
      document.documentElement.setAttribute("dir", next === "dv" ? "rtl" : "ltr");
    }
  }, []);

  const t = useCallback(
    (key) => (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key,
    [lang]
  );

  const value = { lang, dir: lang === "dv" ? "rtl" : "ltr", setLang, t };
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
