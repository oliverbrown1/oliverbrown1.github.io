import React from "react";

type HeroProps = {
  buttonOnClick: () => void;
};

const Hero = ({ buttonOnClick }: HeroProps) => {
  return (
    <section className="hero min-h-screen" id="hero">
      <div className="hero-content text-center">
        <div className="max-w-3xl">
          <p className="section-label mb-5 text-secondary opacity-0 animate-[hero-fade_1s_ease_forwards]">
            Welcome,
          </p>
          <h1 className="text-5xl font-bold tracking-tight opacity-0 animate-[hero-fade_1s_ease_forwards] md:text-7xl">
            Oliver Brown
          </h1>
          <p
            className="mx-auto max-w-2xl py-8 text-lg leading-8 text-base-content/84 opacity-0 animate-[hero-fade_1s_ease_forwards] md:py-10 md:text-xl"
            style={{ animationDelay: "700ms" }}
          >
            is an experienced{" "}
            <span className="font-bold text-secondary">AI Engineer</span>{" "}
            based in London and recent{" "}
            <span className="font-bold text-secondary">
              Computer Science Graduate
            </span>{" "}
            from the University of Warwick
          </p>
          <div
            className="flex flex-col items-center justify-center gap-4 opacity-0 animate-[hero-fade_1s_ease_forwards] sm:flex-row"
            style={{ animationDelay: "1500ms" }}
          >
            <a
              className="btn btn-primary button-refined md:btn-lg px-6 text-sm md:text-base"
              onClick={buttonOnClick}
              type="button"
              href="#about"
            >
              Learn more about me
            </a>
            <a
              className="btn btn-outline button-refined md:btn-lg px-6 text-sm md:text-base"
              href="#projects"
            >
              View My Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero
