import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import principalImg from "@/assets/principal-ramu.jpeg";
import correspondentImg from "@/assets/correspondent-swarupa.jpeg";

export default function LeadershipSection() {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useLanguage();

  const leaders = [
    {
      img: principalImg,
      name: t("principalName"),
      qualification: "M.A., B.Ed",
      role: t("principalRole"),
      message: t("principalMsg"),
    },
    {
      img: correspondentImg,
      name: t("correspondentName"),
      qualification: "B.Sc.",
      role: t("correspondentRole"),
      message: t("correspondentMsg"),
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-28 px-4 section-light" id="leadership">
      <div className="container-custom">
        <h2 className="section-title">
          {t("our")} <span className="gradient-text">{t("leadership")}</span>
        </h2>
        <p className="section-subtitle">{t("leadershipSubtitle")}</p>

        <div className="grid md:grid-cols-2 gap-8 md:gap-10 max-w-4xl mx-auto">
          {leaders.map((leader, i) => (
            <div
              key={leader.name}
              className={`group bg-card rounded-2xl p-8 border border-border text-center transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="relative w-32 h-32 mx-auto mb-6">
                <img
                  src={leader.img}
                  alt={leader.name}
                  className="w-full h-full rounded-full object-cover ring-4 ring-primary/20 transition-all duration-300 group-hover:ring-secondary/40 group-hover:scale-105"
                />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                  {leader.role}
                </div>
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-1">
                {leader.name}
              </h3>
              <p className="text-sm text-secondary font-semibold mb-4">
                {leader.qualification}
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed italic">
                "{leader.message}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
