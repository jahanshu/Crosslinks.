import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Events from "@/components/Events";
import Gallery from "@/components/Gallery";
import WordsFromCore from "@/components/WordsFromCore";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Events />
      <Gallery />
      <WordsFromCore />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
