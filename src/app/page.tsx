import Header from "@/components/Header";
import About from "@/components/About";
import Pillars from "@/components/Pillars";
import Projects from "@/components/Projects";
import Team from "@/components/Team";
import Join from "@/components/Join";
import Footer from "@/components/Footer";

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: '1911 Consulting',
    url: 'https://1911consulting.org',
    logo: 'https://1911consulting.org/logo.png', // assuming this exists based on Next.js public/ structure
    description: "NC State's first student-run consulting organization partnering exclusively with faculty.",
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />
      <About />
      <Pillars />
      <Projects />
      <Team />
      <Join />
      <Footer />
    </main>
  );
}
