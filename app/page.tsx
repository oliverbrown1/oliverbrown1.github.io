"use client";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Threads from "./components/Threads";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-base-100 text-base-content">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[42rem] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(11,87,208,0.14),transparent_42%),radial-gradient(circle_at_top_right,rgba(171,79,22,0.16),transparent_34%)]" />
        <div className="absolute inset-x-[12%] top-16 h-[28rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute inset-x-0 top-8 h-[24rem] opacity-35">
          <Threads amplitude={0.55} distance={0.18} enableMouseInteraction />
        </div>
      </div>

      <Navbar />

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:gap-10 lg:pt-28">
        <Hero />
        <About />
        <Portfolio />
        <Contact />
      </main>
    </div>
  );
}
