const contactLinks = [
  {
    href: "mailto:olivertouki@gmail.com",
    label: "Email me directly",
    description: "Best for roles, collaboration, or a practical AI/product conversation.",
    primary: true,
  },
  {
    href: "https://www.linkedin.com/in/oliver-brown-53067a25b/",
    label: "Connect on LinkedIn",
    description: "Professional background, career context, and a fast introduction path.",
  },
  {
    href: "https://github.com/oliverbrown1",
    label: "View GitHub",
    description: "Code history, experiments, and the projects behind the portfolio.",
  },
];

const Contact = () => {
  return (
    <section
      className="section-shell scroll-mt-28 px-5 py-8 sm:px-7 lg:px-10 lg:py-10"
      id="contact"
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr,1.1fr] lg:items-end">
        <div className="space-y-4">
          <p className="section-label">Contact</p>
          <h2 className="font-display text-4xl leading-tight text-base-content sm:text-5xl">
            If you are building with AI and care about execution quality, let us
            talk.
          </h2>
          <p className="text-lg leading-8 text-base-content/74">
            I am most interested in work where product thinking and model
            capability need to reinforce each other, not compete for attention.
          </p>
        </div>

        <div className="grid gap-4">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              className={`editorial-card flex flex-col gap-3 p-5 ${
                link.primary
                  ? "border-primary/20 bg-primary/[0.07]"
                  : "hover:border-base-content/18"
              }`}
              href={link.href}
              rel="noreferrer"
              target="_blank"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-base-content">
                  {link.label}
                </h3>
                <span className="font-mono-ui text-xs uppercase tracking-[0.16em] text-secondary">
                  Open
                </span>
              </div>
              <p className="text-sm leading-7 text-base-content/72">
                {link.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
