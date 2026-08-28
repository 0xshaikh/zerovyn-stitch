import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import {
  Opportunity,
  Approach,
  Challenge,
  Streams,
  Science,
  Workflow,
  Platform,
  Roadmap,
} from "@/components/Sections";
import { Contact, Footer } from "@/components/Contact";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Journey />
        <Opportunity />
        <Approach />
        <Challenge />
        <Streams />
        <Science />
        <Workflow />
        <Platform />
        <Roadmap />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
