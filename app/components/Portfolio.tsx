import Education from "./Education";
import Experience from "./Experience";
import Projects from "./Projects";

const Portfolio = () => {
  return (
    <section
      className="section-shell scroll-mt-28 px-5 py-8 sm:px-7 lg:px-10 lg:py-10"
      id="portfolio"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <p className="section-label">Portfolio</p>
          <h2 className="font-display text-4xl leading-tight text-base-content sm:text-5xl">
            A profile shaped by product delivery, research depth, and practical
            experimentation.
          </h2>
        </div>
        <p className="max-w-xl text-base leading-7 text-base-content/72">
          The strongest signal here is not just the stack. It is the range:
          agentic systems, ML experiments, and shipped interfaces that needed to
          work for real users.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Education />
        <Experience />
      </div>

      <div className="mt-6">
        <Projects />
      </div>
    </section>
  );
};

export default Portfolio;
