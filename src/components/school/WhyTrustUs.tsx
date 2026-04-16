import { Heart, BookOpen, MessageCircle, Shield, Award, Lock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";

export default function WhyTrustUs() {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useLanguage();

  const reasons = [
    { icon: Heart, title: t("individualAttention"), desc: t("individualAttentionDesc") },
    { icon: BookOpen, title: t("strongBasics"), desc: t("strongBasicsDesc") },
    { icon: MessageCircle, title: t("englishComm"), desc: t("englishCommDesc") },
    { icon: Shield, title: t("disciplineLearning"), desc: t("disciplineLearningDesc") },
    { icon: Award, title: t("competitiveExamPrep"), desc: t("competitiveExamPrepDesc") },
    { icon: Lock, title: t("safeEnvironment"), desc: t("safeEnvironmentDesc") },
  ];

  return (
    <section ref={ref} className="py-20 md:py-28 px-4 section-light" id="about">
      <div className="container-custom">
        <h2 className="section-title">{t("whyParents")} <span className="gradient-text">{t("trustUs")}</span></h2>
        <p className="section-subtitle">{t("trustSubtitle")}</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {reasons.map((r, i) => (
            <div key={i} className={`group bg-card rounded-2xl p-7 border border-border transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:border-primary/20 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                <r.icon className="w-7 h-7 text-primary transition-colors group-hover:text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-3 text-foreground">{r.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-[0.95rem]">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
