import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";
import Hero from "@/components/hero/Hero";
import Legacy from "@/components/sections/Legacy";
import Expertise from "@/components/sections/Expertise";
import Projects from "@/components/sections/Projects";
import Collections from "@/components/sections/Collections";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      <Cursor />
      <main>
        <Hero />
        <Legacy />
        <Expertise />
        <Projects />
        <Collections />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </SmoothScroll>
  );
}
