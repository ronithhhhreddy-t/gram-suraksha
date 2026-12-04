import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  BarChart3,
  Eye,
  Globe,
  GraduationCap,
  Info,
  Menu,
  PhoneCall,
  Type,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_ITEMS } from "@/data/translations";
import { CommunityVillageBadge } from "@/components/illustrations/SafetyIllustrations";
import { cn } from "@/lib/utils";

export const Navbar: React.FC = () => {
  const { lang, setLang, t, fontScale, setFontScale, highContrast, setHighContrast } =
    useLanguage();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const primaryItems = NAV_ITEMS.slice(0, 8);
  const secondaryItems = NAV_ITEMS.slice(8);

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5DFD3] bg-[#FAF8F4]/95 backdrop-blur-md">
      {/* Top Utility & Accessibility Strip */}
      <div className="bg-[#1B4332] text-white text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5">
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline font-medium text-[#CBE0D0]">
              {t(
                "జొన్నాడ & డి. తల్లవలస — డెంకాడ మండలం, విజయనగరం",
                "Jonnada & D. Tallavalasa — Denkada Mandal, Vizianagaram"
              )}
            </span>
            <Link
              to="/emergency"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-2.5 py-0.5 font-semibold text-white hover:bg-[#C2410C] transition-colors"
            >
              <PhoneCall className="h-3 w-3" />
              <span>{t("సైబర్ మోసం హెల్ప్‌లైన్: 1930", "Cyber Fraud Helpline: 1930")}</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Font size controls for elderly users */}
            <div className="flex items-center gap-1 rounded-lg bg-white/10 px-2 py-0.5" title={t("అక్షరాల పరిమాణం", "Text Size")}>
              <Type className="h-3.5 w-3.5 text-[#FBBF24]" />
              <button
                type="button"
                onClick={() => setFontScale("normal")}
                className={cn(
                  "px-1.5 rounded text-[11px] font-semibold cursor-pointer",
                  fontScale === "normal" ? "bg-white text-[#1B4332]" : "text-white/80 hover:text-white"
                )}
                aria-label="Normal text size"
              >
                A
              </button>
              <button
                type="button"
                onClick={() => setFontScale("large")}
                className={cn(
                  "px-1.5 rounded text-xs font-semibold cursor-pointer",
                  fontScale === "large" ? "bg-white text-[#1B4332]" : "text-white/80 hover:text-white"
                )}
                aria-label="Large text size"
              >
                A+
              </button>
              <button
                type="button"
                onClick={() => setFontScale("xlarge")}
                className={cn(
                  "px-1.5 rounded text-sm font-bold cursor-pointer",
                  fontScale === "xlarge" ? "bg-white text-[#1B4332]" : "text-white/80 hover:text-white"
                )}
                aria-label="Extra large text size"
              >
                A++
              </button>
            </div>

            <button
              type="button"
              onClick={() => setHighContrast(!highContrast)}
              className={cn(
                "hidden md:inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-medium cursor-pointer transition-colors",
                highContrast ? "bg-amber-400 text-slate-950" : "bg-white/10 text-white hover:bg-white/20"
              )}
              aria-pressed={highContrast}
            >
              <Eye className="h-3 w-3" />
              <span>{t("కాంట్రాస్ట్", "Contrast")}</span>
            </button>

            <div className="hidden lg:flex items-center gap-2 border-l border-white/20 pl-3">
              {secondaryItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-md px-2 py-0.5 transition-colors",
                    isActive(item.path)
                      ? "bg-white text-[#1B4332] font-semibold"
                      : "text-white/90 hover:bg-white/15"
                  )}
                >
                  {item.path === "/dashboard" ? (
                    <BarChart3 className="h-3 w-3" />
                  ) : item.path === "/cyber-training" ? (
                    <GraduationCap className="h-3 w-3" />
                  ) : (
                    <Info className="h-3 w-3" />
                  )}
                  <span>{t(item.labelTe, item.labelEn)}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <CommunityVillageBadge className="h-10 w-10 transition-transform group-hover:scale-105" />
          <div className="leading-tight">
            <span className="block text-base sm:text-lg font-extrabold tracking-tight text-[#1B4332]">
              GRAM SURAKSHA
            </span>
            <span className="block text-[11px] font-semibold text-[#D97706]">
              {t("గ్రామ సురక్ష • డిజిటల్ భద్రత", "Village Digital Safety")}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Primary navigation">
          {primaryItems.map((item) => {
            const active = isActive(item.path);
            const isEmergency = item.path === "/emergency";
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "rounded-xl px-3 py-2 text-[13px] font-semibold transition-all",
                  isEmergency
                    ? active
                      ? "bg-red-700 text-white shadow-sm"
                      : "bg-red-50 text-red-700 hover:bg-red-100 border border-red-200"
                    : active
                    ? "bg-[#1B4332] text-white shadow-sm"
                    : "text-[#0F172A] hover:bg-[#EFECE4]"
                )}
              >
                {t(item.labelTe, item.labelEn)}
              </Link>
            );
          })}
        </nav>

        {/* Language Switcher + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <div
            className="inline-flex items-center rounded-xl border border-[#D8D0C1] bg-white p-1 shadow-xs"
            role="group"
            aria-label="Language switcher"
          >
            <Globe className="ml-1.5 mr-1 h-4 w-4 text-[#1B4332] hidden sm:block" />
            <button
              type="button"
              onClick={() => setLang("te")}
              className={cn(
                "rounded-lg px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer",
                lang === "te"
                  ? "bg-[#1B4332] text-white"
                  : "text-slate-700 hover:bg-slate-100"
              )}
            >
              తెలుగు
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={cn(
                "rounded-lg px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer",
                lang === "en"
                  ? "bg-[#1B4332] text-white"
                  : "text-slate-700 hover:bg-slate-100"
              )}
            >
              English
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D8D0C1] bg-white text-[#0F172A] hover:bg-[#EFECE4] cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <nav
          className="xl:hidden border-t border-[#E5DFD3] bg-[#FAF8F4] px-4 py-3 space-y-1.5"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
                  active
                    ? "bg-[#1B4332] text-white"
                    : item.path === "/emergency"
                    ? "bg-red-50 text-red-700 border border-red-200"
                    : "bg-white text-[#0F172A] border border-[#E5DFD3] hover:bg-[#EFECE4]"
                )}
              >
                <span>{t(item.labelTe, item.labelEn)}</span>
                <span className="text-xs opacity-70">
                  {lang === "te" ? item.labelEn : item.labelTe}
                </span>
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
};
