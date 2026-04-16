import { BookOpen, PenTool, Mic, RefreshCw } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";

export default function DailyPractice() {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useLanguage();

  const practices = [
    { icon: BookOpen, titleKey: "readingPractice", descKey: "readingPracticeDesc", gradient: "from-primary/10 to-accent" },
    { icon: PenTool, titleKey: "writingPractice", descKey: "writingPracticeDesc", gradient: "from-secondary/10 to-accent" },
    { icon: Mic, titleKey: "speakingPractice", descKey: "speakingPracticeDesc", gradient: "from-primary/10 to-accent" },
    { icon: RefreshCw, titleKey: "conceptReinforcement", descKey: "conceptReinforcementDesc", gradient: "from-secondary/10 to-accent" },
  ];

  return (
    <section ref={ref} className="py-20 md:py-28 px-4">
      <div className="container-custom">
        <h2 className="section-title">{t("ourDaily")} <span className="gradient-text">{t("practiceMethod")}</span></h2>
        <p className="section-subtitle">{t("dailySubtitle")}</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {practices.map((p, i) => (
            <div key={p.titleKey} className={`group bg-card rounded-2xl p-7 border border-border text-center transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: `${i * 0.12}s` }}>
              <div className={`w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center bg-gradient-to-br ${p.gradient} transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                <p.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-3 text-foreground">{t(p.titleKey)}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{t(p.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
