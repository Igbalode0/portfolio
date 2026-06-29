"use client";

import { useState } from "react";
import Loader from "@/components/Loader";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Stack from "@/components/sections/Stack";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  // `started` flips when the loader lifts away, cueing the hero entrance.
  const [started, setStarted] = useState(false);

  return (
    <>
      <Loader onComplete={() => setStarted(true)} />
      <SmoothScroll />
      <Cursor />
      <Navbar />

      <main id="main">
        <Hero start={started} />
        <About />
        <Projects />
        <Services />
        <Stack />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
