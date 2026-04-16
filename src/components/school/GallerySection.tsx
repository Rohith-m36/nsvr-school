import { useState } from "react";
import { X } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import img1 from "@/assets/republic-day.jpeg";
import img2 from "@/assets/students-group.jpeg";
import img3 from "@/assets/students-salute.jpeg";
import img4 from "@/assets/classroom.jpeg";
import img5 from "@/assets/students-computer.jpeg";
import img6 from "@/assets/principal.jpeg";
import img7 from "@/assets/trip-bridge.jpeg";
import img8 from "@/assets/trip-boat.jpeg";
import img9 from "@/assets/trip-water.jpeg";

const categories = ["All", "Events", "Classroom", "Activities"];
const images = [
  { src: img1, alt: "Republic Day celebration", cat: "Events" },
  { src: img2, alt: "Students group photo on field trip", cat: "Activities" },
  { src: img3, alt: "Independence Day flag salute", cat: "Events" },
  { src: img4, alt: "Students learning in classroom", cat: "Classroom" },
  { src: img5, alt: "Students with teacher and computer", cat: "Classroom" },
  { src: img6, alt: "School principal in office", cat: "Activities" },
  { src: img7, alt: "Students field trip near bridge and lake", cat: "Activities" },
  { src: img8, alt: "Students enjoying boat ride on field trip", cat: "Activities" },
  { src: img9, alt: "Students on boat with teacher during trip", cat: "Activities" },
];

const catKeys: Record<string, string> = { All: "all", Events: "events", Classroom: "classroom", Activities: "activities" };

export default function GallerySection() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useLanguage();
  const filtered = filter === "All" ? images : images.filter((i) => i.cat === filter);

  return (
    <section ref={ref} className="py-20 md:py-28 px-4" id="gallery">
      <div className="container-custom">
        <h2 className="section-title">{t("school")} <span className="gradient-text">{t("galleryTitle")}</span></h2>
        <p className="section-subtitle">{t("gallerySubtitle")}</p>

        <div className="flex justify-center gap-2 md:gap-3 mb-12 flex-wrap">
          {categories.map((c) => (
            <button key={c} onClick={() => setFilter(c)} className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${filter === c ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-105" : "bg-muted text-muted-foreground hover:bg-accent hover:scale-105"}`}>
              {t(catKeys[c])}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {filtered.map((img, i) => (
            <div key={img.alt} className={`group overflow-hidden rounded-2xl cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: `${i * 0.1}s` }} onClick={() => setLightbox(img.src)}>
              <img src={img.src} alt={img.alt} className="w-full h-44 md:h-64 object-cover transition-transform duration-700 group-hover:scale-115" loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-[100] bg-foreground/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in" onClick={() => setLightbox(null)}>
          <button className="absolute top-6 right-6 text-primary-foreground bg-foreground/50 hover:bg-foreground/70 rounded-full p-2.5 transition-all" onClick={() => setLightbox(null)}>
            <X className="w-6 h-6" />
          </button>
          <img src={lightbox} alt="Gallery preview" className="max-w-full max-h-[85vh] rounded-2xl object-contain animate-fade-in-up shadow-2xl" />
        </div>
      )}
    </section>
  );
}
