"use client";

import { Language, getLanguageLabel, useLanguage } from "@/lib/i18n";

const langs: Language[] = ["en", "de", "hu"];

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="langSwitcher" aria-label="Language switcher">
      {langs.map((lang) => (
        <button
          key={lang}
          type="button"
          className={`langButton ${language === lang ? "active" : ""}`}
          onClick={() => setLanguage(lang)}
        >
          {getLanguageLabel(lang)}
        </button>
      ))}
    </div>
  );
}
