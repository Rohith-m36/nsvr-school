import { Facebook, Instagram, Youtube, Phone } from "lucide-react";
import schoolLogo from "@/assets/school-logo.jpeg";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-foreground text-background/80 pt-20 pb-8 px-4">
      <div className="container-custom">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img src={schoolLogo} alt="NSVR Public School" className="w-12 h-12 rounded-full object-cover ring-2 ring-secondary/50" />
              <div>
                <h3 className="font-display font-bold text-lg text-background">SVR Public School</h3>
                <p className="text-sm text-background/60">Kondur - Recognized by Govt. of Telangana</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-background/60 mb-5">{t("footerDesc")}</p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-secondary hover:scale-110 transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-background mb-5 text-lg">{t("quickLinks")}</h4>
            <ul className="space-y-3 text-sm">
              {[{ l: t("home"), h: "#home" }, { l: t("about"), h: "#about" }, { l: t("gallery"), h: "#gallery" }, { l: t("contact"), h: "#contact" }].map((item) => (
                <li key={item.h}><a href={item.h} className="hover:text-secondary transition-colors duration-300 hover:pl-1">{item.l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-background mb-5 text-lg">{t("academics")}</h4>
            <ul className="space-y-3 text-sm">
              {[
                t("nurseryToVii"),
                t("englishCommunication"),
                t("competitiveExamPrepShort"),
                t("activityBasedLearning"),
                t("moralEducation"),
              ].map((l) => (
                <li key={l}><span className="text-background/60">{l}</span></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-background mb-5 text-lg">{t("contactUs")}</h4>
            <ul className="space-y-3 text-sm">
              <li className="text-background/60"> SVR Public School - (NSVR), Kondur - Recognized by Govt. of Telangana, Rayaparthy, Warangal, 506314</li>
              <li><a href="tel:+919908423523" className="hover:text-secondary transition-colors duration-300">+91 9908423523</a></li>
              <li><a href="mailto:nsvrpublicschool@gmail.com" className="hover:text-secondary transition-colors duration-300">nsvrpublicschool@gmail.com</a></li>
            </ul>
            <a href="tel:+919908423523" className="btn-secondary text-sm py-2.5 px-5 mt-5">
              <Phone className="w-4 h-4" /> {t("callNow")}
            </a>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 text-center text-sm text-background/40">
          <p>© {new Date().getFullYear()} NSVR Public School, Kondur. {t("allRights")}</p>
        </div>
      </div>
    </footer>
  );
}
