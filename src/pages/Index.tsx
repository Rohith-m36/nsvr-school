import AdmissionAlert from "@/components/school/AdmissionAlert";
import Navbar from "@/components/school/Navbar";
import HeroSection from "@/components/school/HeroSection";
import StatsSection from "@/components/school/StatsSection";
import WhyTrustUs from "@/components/school/WhyTrustUs";
import LeadershipSection from "@/components/school/LeadershipSection";
import TestimonialSection from "@/components/school/TestimonialSection";
import AchieversSection from "@/components/school/AchieversSection";
import StudentDevelopment from "@/components/school/StudentDevelopment";
import DailyPractice from "@/components/school/DailyPractice";
import CompetitivePrep from "@/components/school/CompetitivePrep";
import AdmissionBanner from "@/components/school/AdmissionBanner";
import GallerySection from "@/components/school/GallerySection";
import ContactSection from "@/components/school/ContactSection";
import Footer from "@/components/school/Footer";
import FloatingButtons from "@/components/school/FloatingButtons";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <AdmissionAlert />
      <Navbar />
      <HeroSection />
      <StatsSection />
      <WhyTrustUs />
      <LeadershipSection />
      <AchieversSection />
      <TestimonialSection />
      <StudentDevelopment />
      <DailyPractice />
      <CompetitivePrep />
      <AdmissionBanner />
      <GallerySection />
      <ContactSection />
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default Index;
