import HeroSection from "@/Components/Home/HeroSection/HeroSection";
import ProgramsSection from "@/Components/Home/ProgramsSection/ProgramsSection";
import FeaturesSection from "@/Components/Home/FeaturesSection/FeaturesSection";
import SeminarSection from "@/Components/Home/SeminarSection/SeminarSection";
import FacultySection from "@/Components/Home/FacultySection/FacultySection";
import ResultSection from "@/Components/Home/ResultSection/ResultSection";
import TestimonialSection from "@/Components/Home/TestimonialSection/TestimonialSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProgramsSection />
      <SeminarSection />
      <FeaturesSection />
      <FacultySection />
      <ResultSection />
      <TestimonialSection />
    </>
  );
}
