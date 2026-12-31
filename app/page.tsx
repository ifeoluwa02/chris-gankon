import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Scholarship from "@/components/Scholarship";
import Consultancy from "@/components/Consultancy";
import BookSection from "@/components/BookSection";
import AcademicJourney from "@/components/AcademicJourney";
import TeachingFormation from "@/components/TeachingFormation";
import TheApproach from "@/components/TheApproach";
import OpenLettersSection from "@/components/OpenLettersSection";
import BlogSection from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F5EE]">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Scholarship />
      <Consultancy />
      <BookSection />
      <AcademicJourney />
      <TeachingFormation />
      <TheApproach />
      <OpenLettersSection />
      <BlogSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

