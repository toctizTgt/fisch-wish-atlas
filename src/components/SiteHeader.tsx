"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Compass,
  GitCompare,
  Home,
  Languages,
  Moon,
  Sparkles,
  Sun,
  Trophy,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useLanguage } from "./LanguageProvider";

const NAV_ITEMS = [
  { href: "/", labelEn: "Home", labelVi: "Trang chủ", shortEn: "Home", shortVi: "Trang chủ", icon: Home },
  { href: "/rods", labelEn: "Rod Database", labelVi: "Thư viện Rod", shortEn: "Rods", shortVi: "Rod", icon: BookOpen },
  { href: "/tier-list", labelEn: "Wish Tier List", labelVi: "Xếp hạng Wish", shortEn: "Tier List", shortVi: "Tier List", icon: Trophy },
  { href: "/compare", labelEn: "Compare", labelVi: "So sánh", shortEn: "Compare", shortVi: "So sánh", icon: GitCompare },
  { href: "/enchants", labelEn: "Enchants & Builder", labelVi: "Enchant & Build", shortEn: "Enchants", shortVi: "Enchant", icon: Sparkles },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLanguage();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-xs">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[var(--navy)] focus:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#B99A62]/60 bg-[#102A35] text-[#E6CFA3]">
              <Compass className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="leading-none">
              <span className="font-display block text-sm font-extrabold tracking-[0.08em] uppercase text-[var(--navy)]">
                FISCH WISH ATLAS
              </span>
              <span className="hidden text-[11px] tracking-wide text-[var(--text-secondary)] sm:block">
                {t("Deep-Sea Rod Field Journal · v2.13", "Bách khoa Cần câu Fisch · v2.13")}
              </span>
            </div>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-sm px-3 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#102A35] text-[#F5F4EF] dark:bg-[#287C78] dark:text-white"
                      : "text-[var(--text-main)] hover:bg-[var(--surface-subtle)]"
                  }`}
                >
                  {lang === "vi" ? item.labelVi : item.labelEn}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden rounded-sm border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-1 text-[11px] font-medium text-[var(--text-secondary)] lg:inline-block">
              {t("16 Verified Rods", "16 Rod đã kiểm chứng")}
            </span>

            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === "vi" ? "Switch to English" : "Chuyển sang Tiếng Việt"}
              className="inline-flex h-8 items-center gap-1 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-2 text-xs font-bold text-[var(--navy)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
            >
              <Languages className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === "vi" ? "VI" : "EN"}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface)] text-[var(--text-main)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile one-handed bottom navigation bar */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-[var(--border)] bg-[var(--surface)] md:hidden"
      >
        <div className="grid grid-cols-5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium transition-colors ${
                  active
                    ? "border-t-2 border-[#B99A62] text-[#102A35] dark:text-[#7AD1CC]"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{lang === "vi" ? item.shortVi : item.shortEn}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
