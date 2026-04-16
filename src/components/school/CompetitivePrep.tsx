import { Trophy, Shield, BookMarked, Brain } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import studentsImg from "@/assets/students-salute.jpeg";

export default function CompetitivePrep() {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useLanguage();

  const preps = [
    { icon: Trophy, titleKey: "navodayaPrep", descKey: "navodayaPrepDesc" },
    { icon: Shield, titleKey: "sainikPrep", descKey: "sainikPrepDesc" },
    { icon: BookMarked, titleKey: "gurukulPrep", descKey: "gurukulPrepDesc" },
    { icon: Brain, titleKey: "conceptStrengthening", descKey: "conceptStrengtheningDesc" },
  ];

  return (
    <section ref={ref} className="py-20 md:py-28 px-4 section-light">
      <div className="container-custom">
        <h2 className="section-title">{t("foundationFor")} <span className="gradient-text">{t("competitiveSchools")}</span></h2>
        <p className="section-subtitle">{t("compSubtitle")}</p>
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="grid grid-cols-2 gap-4 md:gap-5">
            {preps.map((p, i) => (
              <div key={p.titleKey} className={`group bg-card rounded-2xl p-6 border border-border transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:border-primary/20 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: `${i * 0.12}s` }}>
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                  <p.icon className="w-6 h-6 text-primary transition-colors group-hover:text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-sm md:text-base">{t(p.titleKey)}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t(p.descKey)}</p>
              </div>
            ))}
          </div>
          <div className="image-hover-zoom rounded-2xl shadow-2xl overflow-hidden">
            <img src={studentsImg} alt="Students preparing for competitive exams at NSVR Public School" className="w-full h-72 md:h-96 object-cover transition-transform duration-700 hover:scale-110" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
