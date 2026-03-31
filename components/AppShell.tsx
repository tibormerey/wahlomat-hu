"use client";

import Link from "next/link";
import { LanguageProvider, useT } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";

function Shell({ children }: { children: React.ReactNode }) {
  const t = useT();

  return (
    <div className="layout">
      <header className="header">
        <div className="between headerTop">
          <div>
            <h1>{t("appTitle")}</h1>
            <p className="subtitle">{t("subtitle")}</p>
          </div>
          <div className="headerControls">
            <LanguageSwitcher />
            <nav className="row">
              <Link href="/" className="navLink">{t("navHome")}</Link>
              <Link href="/about" className="navLink">{t("navMethod")}</Link>
            </nav>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <Shell>{children}</Shell>
    </LanguageProvider>
  );
}
