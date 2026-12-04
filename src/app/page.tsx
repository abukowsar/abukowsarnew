import Header from "@/components/header";
import Hero from "@/components/hero";
import Services from "@/components/services";
import Projects from "@/components/projects";
import Models from "@/components/models";
import Approach from "@/components/approach";
import Blog from "@/components/blog";
import Books from "@/components/books";
import About from "@/components/about";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Awards from "@/components/award";
import StructuredData from "@/components/structured-data";

export default function Home() {
  return (
    <main className="min-h-screen bg-background transition-colors duration-300">
      <StructuredData />
      <Header />
      <Hero />
      <Services />
      <Approach />
      <Projects />
      <Models />
      <Awards />
      <Blog />
      <Books />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
