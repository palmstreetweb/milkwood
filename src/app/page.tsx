import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Care from "@/components/Care";
import Doulas from "@/components/Doulas";
import Rhythm from "@/components/Rhythm";
import Voices from "@/components/Voices";
import Faq from "@/components/Faq";
import Inquire from "@/components/Inquire";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-grow">
        <Hero />
        <Manifesto />
        <Care />
        <Doulas />
        <Rhythm />
        <Voices />
        <Faq />
        <Inquire />
      </main>
      <Footer />
    </>
  );
}
