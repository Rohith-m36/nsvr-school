import { X, GraduationCap } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AdmissionAlert() {
  const [show, setShow] = useState(true);
  const { t } = useLanguage();

  if (!show) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-secondary via-secondary to-primary text-primary-foreground py-2.5 px-4 animate-fade-in">
      <div className="container-custom flex items-center justify-center gap-3 relative">
        <GraduationCap className="w-4 h-4 flex-shrink-0 animate-pulse-soft" />
        <p className="text-xs md:text-sm font-semibold tracking-wide text-center">
          🎓 {t("admissionAlertText")}
        </p>
        <button
          onClick={() => setShow(false)}
          className="absolute right-0 p-1 rounded-full hover:bg-background/20 transition-all"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
