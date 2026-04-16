import { MessageCircle, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a href="https://wa.me/919908423523" target="_blank" rel="noopener noreferrer" className="floating-btn bottom-6 right-6 w-14 h-14 bg-success text-success-foreground animate-bounce-gentle hover:animate-none" aria-label="Chat on WhatsApp">
        <MessageCircle className="w-7 h-7" />
      </a>

      {showTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="floating-btn bottom-24 right-6 w-12 h-12 bg-primary text-primary-foreground animate-fade-in hover:shadow-xl" aria-label="Scroll to top">
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
}
