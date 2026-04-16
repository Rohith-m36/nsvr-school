import { Trophy, Star } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import posterImg from "@/assets/gurukul-achievers-poster.jpeg";
import studentMousin from "@/assets/student-mousin.jpeg";
import studentBoy2 from "@/assets/student-boy2.jpeg";
import studentHaroon from "@/assets/student-haroon.jpeg";
import studentBoy3 from "@/assets/student-boy3.jpeg";

const achievers = [
  { name: "MD.Mousin", exam: "Gurukulam 2025-26", img: studentMousin },
  { name: "Junna Shiva", exam: "Gurukulam 2025-26", img: studentBoy2 },
  { name: "MD.Haroon Ahmad", exam: "Gurukulam 2025-26", img: studentHaroon },
  { name: "Guguloth Akash", exam: "Gurukulam 2025-26", img: studentBoy3 },
];

export default function AchieversSection() {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useLanguage();

  return (
    <section ref={ref} className="py-20 md:py-28 px-4 overflow-hidden" id="achievers">
      <div className="container-custom">
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/20 rounded-full px-5 py-2 mb-6">
            <Trophy className="w-4 h-4 text-secondary" />
            <span className="text-sm font-semibold text-secondary">{t("proudMoment")}</span>
          </div>
        </div>
        <h2 className="section-title">
          {t("our")} <span className="gradient-text">{t("achievers")}</span>
        </h2>
        <p className="section-subtitle">{t("achieversSubtitle")}</p>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Poster */}
          <div className={`image-hover-zoom rounded-2xl shadow-2xl overflow-hidden ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <img
              src={posterImg}
              alt="Gurukulam achievers congratulations poster"
              className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
              loading="lazy"
            />
          </div>

          {/* Achievers Grid */}
          <div>
            <h3 className="font-display font-bold text-xl md:text-2xl text-foreground mb-6 flex items-center gap-2">
              <Star className="w-6 h-6 text-secondary fill-secondary" />
              {t("selectedStudents")}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {achievers.map((a, i) => (
                <div
                  key={a.name}
                  className={`group bg-card rounded-2xl p-5 border-2 border-secondary/20 text-center transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:border-secondary/50 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
                  style={{ animationDelay: `${i * 0.12}s` }}
                >
                  <div className="w-20 h-20 mx-auto mb-3 rounded-full overflow-hidden ring-3 ring-secondary/30 transition-all duration-300 group-hover:ring-secondary group-hover:scale-105">
                    <img
                      src={a.img}
                      alt={a.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h4 className="font-semibold text-foreground text-sm mb-1">{a.name}</h4>
                  <span className="inline-block bg-secondary/10 text-secondary text-xs font-semibold px-3 py-1 rounded-full">
                    {a.exam}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
