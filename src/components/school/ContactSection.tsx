import { useState } from "react";
import { Phone, MapPin, Mail, Send, CalendarCheck } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ContactSection() {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Name: ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/919908423523?text=${text}`, "_blank");
  };

  return (
    <section ref={ref} className="py-20 md:py-28 px-4 section-light" id="contact">
      <div className="container-custom">
        <h2 className="section-title">{t("getIn")} <span className="gradient-text">{t("touch")}</span></h2>
        <p className="section-subtitle">{t("contactSubtitle")}</p>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          <div className={`bg-card rounded-2xl p-8 md:p-10 border border-border shadow-xl ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <h3 className="font-display font-semibold text-2xl mb-8 text-foreground">{t("sendEnquiry")}</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <input type="text" placeholder={t("yourName")} required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-5 py-3.5 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/30 transition-all duration-300" />
              <input type="tel" placeholder={t("phoneNumber")} required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-5 py-3.5 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/30 transition-all duration-300" />
              <textarea placeholder={t("yourMessage")} rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-5 py-3.5 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/30 transition-all duration-300 resize-none" />
              <button type="submit" className="btn-primary w-full justify-center py-4 text-base">
                <Send className="w-5 h-5" /> {t("sendViaWhatsApp")}
              </button>
            </form>
            <a href="tel:+919908423523" className="btn-secondary w-full justify-center py-3.5 mt-4">
              <Phone className="w-5 h-5" /> {t("callNow")}
            </a>
            <a href="#contact" className="block text-center mt-3 border-2 border-primary text-primary hover:bg-primary/5 w-full py-3.5 rounded-full font-semibold transition-all duration-300 inline-flex items-center justify-center gap-2">
              <CalendarCheck className="w-5 h-5 inline" /> {t("bookVisit")}
            </a>
          </div>

          <div className={`space-y-6 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: "0.2s" }}>
            <div className="rounded-2xl overflow-hidden shadow-xl h-64 md:h-72">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.0!2d78.5!3d16.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDMwJzAwLjAiTiA3OMKwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" title="NSVR Public School location on Google Maps" />
            </div>
            <div className="space-y-4">
              <a href="tel:+919908423523" className="group flex items-center gap-4 p-5 bg-card rounded-xl border border-border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/20">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                  <Phone className="w-6 h-6 text-primary transition-colors group-hover:text-primary-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{t("phoneWhatsApp")}</p>
                  <p className="text-muted-foreground">+91 9908423523</p>
                </div>
              </a>
              <a href="https://maps.app.goo.gl/WYatQNC2s9EuQGrp6" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 p-5 bg-card rounded-xl border border-border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/20">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                  <MapPin className="w-6 h-6 text-primary transition-colors group-hover:text-primary-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{t("address")}</p>
                  <p className="text-muted-foreground">NSVR Public School, Kondur</p>
                </div>
              </a>
              <div className="flex items-center gap-4 p-5 bg-card rounded-xl border border-border">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{t("email")}</p>
                  <p className="text-muted-foreground">nsvrpublicschool@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
