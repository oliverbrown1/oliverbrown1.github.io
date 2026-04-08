"use client";

import Image, { StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import graphic1 from "../../assets/mern.png";
import graphic2 from "../../assets/taskmanager.png";
import graphic3 from "../../assets/connect4.png";
import graphic4 from "../../assets/PortfolioWebsite.png";
import graphic5 from "../../assets/NewsAnalysis.png";

type ProjectSlide = {
  id: string;
  href: string;
  image: StaticImageData;
  name: string;
  description: string;
  tags: string[];
  tagIcons: string[];
  textTone: "light" | "dark";
};

const projectSlides: ProjectSlide[] = [
  {
    id: "item1",
    href: "https://github.com/oliverbrown1/mern-ecommerce-solution",
    image: graphic1,
    name: "Full-Stack Ecommerce using MERN",
    description:
      "Prototype ecommerce platform covering JWT auth, catalog flows, and a daisyUI frontend that balances velocity with a credible product feel.",
    tags: ["React", "TailwindCSS", "Node.js", "Express.js"],
    tagIcons: [
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original-wordmark.svg",
    ],
    textTone: "light",
  },
  {
    id: "item2",
    href: "https://github.com/oliverbrown1/ReactTaskManager",
    image: graphic2,
    name: "Full-Stack Task Manager Web App",
    description:
      "Task-management product concept with an AI assistant, Llama-based workflows, and PocketBase-backed state orchestration.",
    tags: ["React", "TailwindCSS", "Next.js", "PocketBase"],
    tagIcons: [
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg",
      "https://cdn.simpleicons.org/pocketbase/0",
    ],
    textTone: "dark",
  },
  {
    id: "item3",
    href: "https://github.com/oliverbrown1/gradient-boosted-trees",
    image: graphic3,
    name: "Gradient Boosted Trees",
    description:
      "Applied ML experimentation on California housing data, using Python notebooks and structured data analysis to compare model behavior.",
    tags: ["Python", "Jupyter Notebook", "Pandas"],
    tagIcons: [
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/jupyter/jupyter-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/pandas/pandas-original.svg",
    ],
    textTone: "light",
  },
  {
    id: "item4",
    href: "https://github.com/oliverbrown1/portfolio_website",
    image: graphic4,
    name: "Portfolio Website",
    description:
      "A previous generation of this site built while moving from Bootstrap conventions toward a more custom Next.js and React frontend setup.",
    tags: ["React", "TailwindCSS", "Next.js"],
    tagIcons: [
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg",
    ],
    textTone: "light",
  },
  {
    id: "item5",
    href: "https://github.com/oliverbrown1/news_sentiment_analysis/tree/main",
    image: graphic5,
    name: "News Sentiment Analysis",
    description:
      "NLP pipeline for scraping, sentiment scoring, and comparing article tone using Hugging Face models, PyTorch, and Pandas.",
    tags: ["Python", "Hugging Face", "PyTorch", "Pandas"],
    tagIcons: [
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg",
      "https://huggingface.co/front/assets/huggingface_logo-noborder.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/pytorch/pytorch-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/pandas/pandas-original.svg",
    ],
    textTone: "light",
  },
];

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoScroll, setIsAutoScroll] = useState(true);

  useEffect(() => {
    if (!isAutoScroll) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % projectSlides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isAutoScroll]);

  const activeProject = projectSlides[activeIndex];
  const activeTextTone =
    activeProject.textTone === "dark" ? "text-slate-950" : "text-white";

  const selectProject = (index: number) => {
    setActiveIndex(index);
    setIsAutoScroll(false);
  };

  return (
    <article className="editorial-card p-5 lg:p-6">
      <div className="space-y-2">
        <p className="section-label">Projects</p>
        <p className="text-sm leading-7 text-base-content/72">
          Selected work across AI tooling, full-stack product experiments, and
          machine-learning exploration.
        </p>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.35fr,0.65fr]">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-base-content/10 bg-neutral">
          <div className="absolute inset-0">
            <div className="relative h-full w-full">
              <Image
                alt={activeProject.name}
                className="object-cover"
                fill
                priority
                sizes="(max-width: 1279px) 100vw, 820px"
                src={activeProject.image}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950/28 via-slate-950/48 to-slate-950/78" />
          </div>

          <div
            className={`relative flex min-h-[28rem] flex-col justify-end gap-5 p-5 sm:p-7 ${activeTextTone}`}
          >
            <div className="max-w-2xl space-y-4">
              <p className="font-mono-ui text-xs uppercase tracking-[0.18em] text-white/72">
                Featured case study
              </p>
              <h3 className="font-display text-4xl leading-tight sm:text-5xl">
                {activeProject.name}
              </h3>
              <p className="max-w-xl text-base leading-7 text-white/82 sm:text-lg">
                {activeProject.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {activeProject.tags.map((tag, index) => (
                <span
                  key={tag}
                  className="tooltip rounded-full border border-white/18 bg-white/10 px-3 py-2 backdrop-blur-sm"
                  data-tip={tag}
                >
                  <span className="flex items-center gap-2 text-sm text-white">
                    <Image
                      alt={tag}
                      className="h-5 w-5"
                      height={20}
                      src={activeProject.tagIcons[index]}
                      style={
                        tag === "Express.js" ? { filter: "invert(1)" } : undefined
                      }
                      unoptimized
                      width={20}
                    />
                    {tag}
                  </span>
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                className="btn btn-primary rounded-full px-5"
                href={activeProject.href}
                rel="noreferrer"
                target="_blank"
              >
                View project
              </a>
              <div className="flex items-center gap-2">
                <button
                  aria-label="Previous project"
                  className="btn btn-circle btn-outline border-white/28 bg-white/10 text-white hover:bg-white/18"
                  onClick={() =>
                    selectProject(
                      activeIndex === 0
                        ? projectSlides.length - 1
                        : activeIndex - 1
                    )
                  }
                  type="button"
                >
                  ❮
                </button>
                <button
                  aria-label="Next project"
                  className="btn btn-circle btn-outline border-white/28 bg-white/10 text-white hover:bg-white/18"
                  onClick={() =>
                    selectProject((activeIndex + 1) % projectSlides.length)
                  }
                  type="button"
                >
                  ❯
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-3">
          {projectSlides.map((project, index) => {
            const selected = index === activeIndex;

            return (
              <button
                key={project.id}
                className={`rounded-[1.4rem] border p-4 text-left ${
                  selected
                    ? "border-primary bg-primary/8 shadow-sm"
                    : "border-base-content/10 bg-base-100/65 hover:bg-base-100"
                }`}
                onClick={() => selectProject(index)}
                type="button"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-secondary">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h4 className="mt-2 text-base font-semibold text-base-content">
                      {project.name}
                    </h4>
                  </div>
                  {selected ? (
                    <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-content">
                      Active
                    </span>
                  ) : null}
                </div>
                <p className="mt-3 text-sm leading-6 text-base-content/70">
                  {project.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
};

export default Projects;
