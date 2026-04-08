const focusAreas = [
  {
    title: "Agentic systems",
    description:
      "Designing workflows where orchestration, grounding, and user experience matter as much as the model.",
  },
  {
    title: "Production-minded engineering",
    description:
      "Building interfaces and backend flows that feel reliable enough to use, not just interesting enough to demo.",
  },
  {
    title: "Technical range",
    description:
      "Comfortable moving between LLM evaluation, frontend implementation, and full-stack delivery when the product needs it.",
  },
];

const About = () => {
  return (
    <section
      className="section-shell scroll-mt-28 px-5 py-8 sm:px-7 lg:px-10 lg:py-10"
      id="about"
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
        <div className="space-y-4">
          <p className="section-label">About</p>
          <h2 className="font-display text-4xl leading-tight text-base-content sm:text-5xl">
            Technical credibility, product curiosity, and a bias toward useful
            outcomes.
          </h2>
        </div>

        <div className="space-y-5">
          <p className="text-lg leading-8 text-base-content/78">
            I am a Generative AI Engineer focused on what LLMs and agentic
            systems can do in real products today, especially where interface
            design and workflow reliability are part of the solution.
          </p>
          <p className="text-lg leading-8 text-base-content/78">
            Alongside my role at Flutter, I keep building across machine
            learning and full-stack development, using side projects to sharpen
            both product judgment and implementation depth.
          </p>
          <p className="text-lg leading-8 text-base-content/78">
            Outside work, I still spend time at the piano and on PC games,
            which probably explains why I care about systems that feel both
            precise and enjoyable to use.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {focusAreas.map((area) => (
          <article key={area.title} className="editorial-card p-5">
            <p className="font-mono-ui text-xs uppercase tracking-[0.18em] text-secondary">
              {area.title}
            </p>
            <p className="mt-3 text-base leading-7 text-base-content/74">
              {area.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default About;
