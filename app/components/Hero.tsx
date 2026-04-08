const highlights = [
  "Agentic workflow design",
  "LLM product delivery",
  "Applied ML and full-stack execution",
];

const stats = [
  { value: "3+", label: "production teams and internships shipped into" },
  { value: "5", label: "featured portfolio case studies" },
  { value: "Warwick", label: "computer science foundation" },
];

const Hero = () => {
  return (
    <section
      className="section-shell scroll-mt-28 px-5 py-8 sm:px-7 lg:px-10 lg:py-10"
      id="top"
    >
      <div className="grid gap-8 lg:grid-cols-[1.25fr,0.75fr] lg:items-end">
        <div className="space-y-6">
          <div
            className="eyebrow-chip animate-hero-fade"
            style={{ animationDelay: "80ms" }}
          >
            London-based AI engineer
          </div>

          <div className="space-y-5">
            <p
              className="section-label animate-hero-fade"
              style={{ animationDelay: "150ms" }}
            >
              Applied AI Portfolio
            </p>
            <h1
              className="font-display animate-hero-fade text-5xl leading-none text-base-content sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "220ms" }}
            >
              Oliver Brown builds useful AI systems with product taste.
            </h1>
            <p
              className="animate-hero-fade max-w-2xl text-lg leading-8 text-base-content/76 sm:text-xl"
              style={{ animationDelay: "320ms" }}
            >
              I work on agentic workflows, LLM-powered user experiences, and
              practical ML products that need to feel credible both technically
              and visually.
            </p>
          </div>

          <div
            className="animate-hero-fade flex flex-wrap gap-3"
            style={{ animationDelay: "430ms" }}
          >
            <a className="btn btn-primary rounded-full px-6" href="#portfolio">
              Explore selected work
            </a>
            <a className="btn btn-outline rounded-full px-6" href="#contact">
              Start a conversation
            </a>
          </div>

          <div
            className="animate-hero-fade flex flex-wrap gap-2"
            style={{ animationDelay: "540ms" }}
          >
            {highlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-base-content/10 bg-white/70 px-3 py-2 text-sm text-base-content/72"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <aside
          className="editorial-card animate-drift-in grid gap-4 p-5 lg:p-6"
          style={{ animationDelay: "380ms" }}
        >
          <div className="space-y-2">
            <p className="section-label">Current focus</p>
            <p className="text-sm leading-7 text-base-content/74">
              Generative AI Engineer at Flutter, working on multimodal and
              agentic use cases that move beyond the chatbot pattern.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-base-content/10 bg-base-100/70 p-4"
              >
                <p className="font-display text-3xl leading-none text-primary">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm leading-6 text-base-content/72">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Hero;
