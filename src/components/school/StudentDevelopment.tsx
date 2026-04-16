import { BookOpen, PenTool, Mic, Heart, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import classroomImg from "@/assets/classroom.jpeg";

export default function StudentDevelopment() {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useLanguage();

  const skills = [
    { icon: BookOpen, titleKey: "readingSkills", descKey: "readingSkillsDesc" },
    { icon: PenTool, titleKey: "writingSkills", descKey: "writingSkillsDesc" },
    { icon: Mic, titleKey: "speakingSkills", descKey: "speakingSkillsDesc" },
    { icon: Heart, titleKey: "moralValues", descKey: "moralValuesDesc" },
    { icon: Sparkles, titleKey: "confidenceBuilding", descKey: "confidenceBuildingDesc" },
  ];

  return (
    <section ref={ref} className="py-20 md:py-28 px-4 section-light" id="academics">
      <div className="container-custom">
        <h2 className="section-title">{t("howWe")} <span className="gradient-text">{t("developStudents")}</span></h2>
        <p className="section-subtitle">{t("devSubtitle")}</p>
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="image-hover-zoom rounded-2xl shadow-2xl overflow-hidden">
            <img src={classroomImg} alt="Students learning in classroom at NSVR Public School" className="w-full h-72 md:h-96 object-cover transition-transform duration-700 hover:scale-110" loading="lazy" />
          </div>
          <div className="space-y-4">
            {skills.map((s, i) => (
              <div key={s.titleKey} className={`group flex gap-4 items-start p-5 rounded-xl bg-card border border-border transition-all duration-500 hover:shadow-lg hover:-translate-y-1 hover:border-primary/20 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                  <s.icon className="w-6 h-6 text-primary transition-colors group-hover:text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{t(s.titleKey)}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t(s.descKey)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
