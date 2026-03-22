"use client";

import * as React from "react";

export type Language = "en" | "ja";

interface LanguageContextValue {
  lang: Language;
  setLang: (l: Language) => void;
}

const LanguageContext = React.createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
});

interface LanguageProviderProps {
  children: React.ReactNode;
  defaultLang?: Language;
  storageKey?: string;
}

const LanguageProvider = ({
  children,
  defaultLang = "en",
  storageKey = "yulae_lang",
}: LanguageProviderProps) => {
  const [lang, setLangState] = React.useState<Language>(defaultLang);

  React.useEffect(() => {
    const stored = localStorage.getItem(storageKey) as Language | null;
    if (stored === "en" || stored === "ja") setLangState(stored);
  }, [storageKey]);

  const setLang = React.useCallback(
    (l: Language) => {
      setLangState(l);
      localStorage.setItem(storageKey, l);
    },
    [storageKey]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

const useLanguage = () => React.useContext(LanguageContext);

export { LanguageProvider, useLanguage, LanguageContext };
