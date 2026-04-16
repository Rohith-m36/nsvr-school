import { useState, useEffect } from "react";
import { Menu, X, Phone, Sun, Moon, Globe } from "lucide-react";
import schoolLogo from "@/assets/school-logo.jpeg";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [alertVisible, setAlertVisible] = useState(true);
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { label: t("home"), href: "#home" },
    { label: t("about"), href: "#about" },
    { label: t("academics"), href: "#academics" },
    { label: t("gallery"), href: "#gallery" },
    { label: t("contact"), href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      // Check if alert is still visible
      const alertEl = document.querySelector('[class*="z-[60]"]');
      setAlertVisible(!!alertEl);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const topOffset = alertVisible ? "top-[42px]" : "top-0";

  return (
    <nav className={`fixed ${topOffset} left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "navbar-scrolled py-2" : "bg-transparent py-4"}`}>
      <div className="container-custom flex items-center justify-between px-4">
        <a href="#home" className="flex items-center gap-3 group">
          <img src={schoolLogo} alt="NSVR Public School Logo" className="w-11 h-11 rounded-full object-cover ring-2 ring-secondary/50 transition-transform duration-300 group-hover:scale-110" />
          <div>
            <h1 className={`font-display font-bold text-base md:text-lg leading-tight transition-colors ${scrolled ? "text-foreground" : "text-primary-foreground"}`}>
              SVR Public School - (NSVR)
            </h1>
            <p className={`text-xs transition-colors ${scrolled ? "text-muted-foreground" : "text-primary-foreground/70"}`}>Kondur - Recognized by Govt. of Telangana</p>
          </div>
        </a>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className={`text-sm font-medium transition-all duration-300 hover:text-secondary relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-[-4px] after:left-0 after:bg-secondary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left ${scrolled ? "text-foreground" : "text-primary-foreground"}`}>
              {l.label}
            </a>
          ))}

          <button
            onClick={() => setLang(lang === "en" ? "te" : "en")}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all duration-300 hover:scale-105 ${scrolled ? "border-border text-foreground hover:bg-accent" : "border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"}`}
          >
            <Globe className="w-3.5 h-3.5" />
            {lang === "en" ? "తెలుగు" : "English"}
          </button>

          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-all duration-300 hover:scale-110 ${scrolled ? "text-foreground hover:bg-accent" : "text-primary-foreground hover:bg-primary-foreground/10"}`}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
          </button>

          <a href="tel:+919908423523" className="btn-secondary text-sm py-2 px-5">
            <Phone className="w-4 h-4" /> {t("callNow")}
          </a>
        </div>

        {/* Mobile toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setLang(lang === "en" ? "te" : "en")}
            className={`text-xs font-semibold px-2.5 py-1 rounded-full border transition-all ${scrolled ? "border-border text-foreground" : "border-primary-foreground/30 text-primary-foreground"}`}
          >
            {lang === "en" ? "తె" : "EN"}
          </button>
          <button
            onClick={toggleTheme}
            className={`p-1.5 rounded-full transition-all ${scrolled ? "text-foreground" : "text-primary-foreground"}`}
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className={`p-2 ${scrolled ? "text-foreground" : "text-primary-foreground"}`}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${mobileOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="bg-card shadow-2xl border-t border-border">
          <div className="flex flex-col p-4 gap-1">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="text-foreground font-medium py-3 px-4 rounded-xl hover:bg-accent transition-all duration-200 active:scale-[0.98]">
                {l.label}
              </a>
            ))}
            <a href="tel:+919908423523" className="btn-secondary text-sm py-3 px-4 justify-center mt-3 rounded-xl">
              <Phone className="w-4 h-4" /> {t("callNow")}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
