import { About } from "@/components/About";
import { BookShowcase } from "@/components/BookShowcase";
import { CoachingPrograms } from "@/components/CoachingPrograms";
import { CTA } from "@/components/CTA";
import { Disciplines } from "@/components/Disciplines";
import { FAQ } from "@/components/FAQ";
import { FitnessJourney } from "@/components/FitnessJourney";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MartialArts } from "@/components/MartialArts";
import { Navbar } from "@/components/Navbar";
import { Nutrition } from "@/components/Nutrition";
import { Philosophy } from "@/components/Philosophy";
import { Transformation } from "@/components/Transformation";
import { Yoga } from "@/components/Yoga";
import { Cursor } from "@/components/ui/Cursor";
import { Providers } from "@/components/ui/Providers";
import { FAQS } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Alex Carter",
      jobTitle: "Human Performance Coach",
      description:
        "Fictional demo persona: a human performance coach working across strength, nutrition, martial arts and yoga.",
    },
    {
      "@type": "Book",
      name: "Built Different",
      alternativeHeadline: "The Science of Building Your Strongest Self",
      author: { "@type": "Person", name: "Alex Carter" },
      bookFormat: "https://schema.org/Hardcover",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <Providers>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Disciplines />
        <FitnessJourney />
        <Nutrition />
        <MartialArts />
        <Yoga />
        <BookShowcase />
        <CoachingPrograms />
        <Transformation />
        <Philosophy />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <Cursor />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </Providers>
  );
}
