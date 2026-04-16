import { GraduationCap, Users, Calendar, Target } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useCountUp } from "@/hooks/useCountUp";
import { useLanguage } from "@/contexts/LanguageContext";

function StatCard({ icon: Icon, value, suffix, label, isVisible, delay }: any) {
  const count = useCountUp(value, isVisible);
  return (
    <div className={`text-center p-8 rounded-2xl bg-card border border-border transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: `${delay}s` }}>
      <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-accent flex items-center justify-center transition-transform duration-300 hover:scale-110 hover:rotate-3">
        <Icon className="w-8 h-8 text-primary" />
      </div>
      <div className="stat-counter mb-2">{count}{suffix}</div>
      <p className="text-muted-foreground font-medium text-sm">{label}</p>
    </div>
  );
}

export default function StatsSection() {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useLanguage();

  const stats = [
    { icon: GraduationCap, value: 1000, suffix: "+", label: t("students") },
    { icon: Users, value: 100, suffix: "+", label: t("teachers") },
    { icon: Calendar, value: 30, suffix: "+", label: t("yearsExp") },
    { icon: Target, value: 100, suffix: "%", label: t("foundationFocus") },
  ];

  return (
    <section ref={ref} className="py-20 md:py-28 px-4">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} isVisible={isVisible} delay={i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
}
