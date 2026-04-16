import { ArrowRight, Clock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AdmissionBanner() {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useLanguage();
  return (
    <section ref={ref} className={`admission-banner py-16 md:py-20 px-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
      <div className="container-custom text-center">
        <div className="inline-flex items-center gap-2 bg-background/20 backdrop-blur-sm rounded-full px-5 py-2 mb-5 animate-bounce-gentle">
          <Clock className="w-4 h-4" />
          <span className="text-sm font-semibold tracking-wide">{t("limitedSeats")}</span>
        </div>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">{t("admissions2026")}</h2>
        <p className="text-lg opacity-90 mb-3 font-semibold">{t("nurseryToVii")}</p>
        <p className="text-base opacity-80 mb-8 max-w-xl mx-auto leading-relaxed">{t("admissionDesc")}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#contact" className="bg-background text-foreground px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 inline-flex items-center justify-center gap-2 text-base">
            {t("applyNow")} <ArrowRight className="w-5 h-5" />
          </a>
          <a href="https://wa.me/919908423523" target="_blank" rel="noopener noreferrer" className="border-2 border-background/80 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:bg-background/10 inline-flex items-center justify-center gap-2 text-base">
            {t("whatsappEnquiry")}
          </a>
        </div>
      </div>
    </section>
  );
}
