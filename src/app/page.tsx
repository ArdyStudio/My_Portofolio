import { About } from "@/components/About";
import { ChatWidget } from "@/components/ai/ChatWidget";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { BackgroundMesh } from "@/components/ui/BackgroundMesh";

export default function Home() {
  return (
    <>
      <BackgroundMesh />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <ChatWidget />
    </>
  );
}
