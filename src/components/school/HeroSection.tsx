import { ArrowRight, BookOpen } from "lucide-react";
import heroImg from "@/assets/republic-day.jpeg";
import { useLanguage } from "@/contexts/LanguageContext";

export default function HeroSection() {
  const { t } = useLanguage();
  return (
    <section id="home" className="relative min-h-[100svh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="NSVR Public School students during Republic Day celebration" className="w-full h-full object-cover scale-105" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/80 to-primary/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,transparent_50%,hsl(var(--primary)/0.3)_100%)]" />
      </div>

      <div className="relative container-custom pt-28 pb-20 md:pt-36 md:pb-28 px-4">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm border border-secondary/30 rounded-full px-5 py-2 mb-8 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse-soft" />
            <span className="text-sm font-semibold text-primary-foreground/90 tracking-wide">{t("admissionsOpen")}</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] xl:text-6xl font-display font-bold text-primary-foreground leading-[1.1] mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            {t("heroTitle1")}{" "}
            <span className="gradient-text">{t("heroTitle2")}</span>
          </h2>

          <p className="text-base md:text-lg lg:text-xl text-primary-foreground/80 mb-10 leading-relaxed max-w-xl animate-fade-in-up" style={{ animationDelay: "0.35s" }}>
            {t("heroDesc")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
            <a href="#contact" className="btn-secondary text-base py-4 px-8 shadow-xl shadow-secondary/25">
              <BookOpen className="w-5 h-5" /> {t("admissionOpen")}
            </a>
            <a href="#contact" className="btn-outline-hero text-base py-4 px-8">
              {t("enquiryNow")} <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
          <path d="M0 100L60 85C120 70 240 40 360 30C480 20 600 30 720 40C840 50 960 60 1080 55C1200 50 1320 30 1380 20L1440 10V100H0Z" fill="hsl(var(--background))" />
        </svg>
      </div>
    </section>
  );
}
