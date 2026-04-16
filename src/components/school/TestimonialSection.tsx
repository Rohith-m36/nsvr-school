import { Star, Quote } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";

const testimonials = [
  { name: "Lakshmi Devi", role: "Parent of Class 3 Student", text: "My child improved reading and English communication tremendously within months. The teachers give personal attention to every student.", rating: 5 },
  { name: "Ramesh Kumar", role: "Parent of Class 5 Student", text: "The discipline and moral values taught here are remarkable. My son is now preparing for Navodaya with full confidence.", rating: 5 },
  { name: "Sujatha M.", role: "Parent of Class 2 Student", text: "Even though we are in a rural area, the education quality matches city schools. Very happy with the English focus.", rating: 5 },
];

export default function TestimonialSection() {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useLanguage();
  return (
    <section ref={ref} className="py-20 md:py-28 px-4">
      <div className="container-custom">
        <h2 className="section-title">{t("whatParents")} <span className="gradient-text">{t("sayAboutUs")}</span></h2>
        <p className="section-subtitle">{t("testimonialSubtitle")}</p>
        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {testimonials.map((item, i) => (
            <div key={item.name} className={`group bg-card rounded-2xl p-8 border border-border relative transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: `${i * 0.15}s` }}>
              <Quote className="w-10 h-10 text-secondary/20 absolute top-6 right-6 transition-all duration-300 group-hover:text-secondary/40 group-hover:scale-110" />
              <div className="flex gap-1 mb-5">
                {Array.from({ length: item.rating }).map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-7 italic text-[0.95rem]">"{item.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-display font-bold text-primary text-lg ring-2 ring-primary/20">
                  {item.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
