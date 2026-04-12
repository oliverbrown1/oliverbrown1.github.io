"use client";
import React from "react";

type AboutProps = {
  aboutMePressed: boolean;
  toggleAboutMe: () => void;
};

const aboutHighlights = [
  {
    title: "Current role",
    value: "Flutter Entertainment",
  },
  {
    title: "Focus",
    value: "Agentic/LLM-based workflows",
  },
  {
    title: "Education",
    value: "Warwick CS",
  },
];

const About = ({ aboutMePressed, toggleAboutMe }: AboutProps) => {

  return (
    <section className="space-y-6" id="about">
      <div className="surface-panel rounded-2xl p-2 mb-5 md:p-6 md:mb-0 shadow-md">

        <div className="mt-2 overflow-hidden rounded-2xl border border-base-300/70 bg-base-100/60">
          <div className="flex flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-6">
            <div className="space-y-2">
              <p className="section-label text-secondary">
                About
              </p>
              <p className="max-w-2xl text-sm leading-7 text-base-content/72">
                I build practical agentic and LLM-based systems, with a focus on transforming user experiences.
              </p>
            </div>
            <button
              type="button"
              aria-expanded={aboutMePressed}
              className="btn btn-ghost self-start rounded-full border border-secondary/20 px-5 text-sm font-semibold text-secondary hover:bg-secondary/10"
              onClick={toggleAboutMe}
            >
              {aboutMePressed ? "Hide details" : "Show details"}
            </button>
          </div>

          <div
            aria-hidden={aboutMePressed}
            className={`overflow-y-scroll transition-[max-height,opacity]  duration-300 ${
              aboutMePressed ? "max-h-[520px] opacity-100 mr-5 ml-5 mb-5" : "max-h-0 opacity-0"
            }`}
          >
            <div className="mt-5 grid gap-3 md:grid-cols-3">
                {aboutHighlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-base-300/70 bg-base-100/50 px-4 py-4"
                  >
                    <p className="section-label mb-2 text-secondary/90">
                      {item.title}
                    </p>
                    <p className="text-sm font-semibold text-base-content">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            <div className="p-2 md:p-10 text-md text-base-content/80">
              <div className="space-y-4">
                <p>
                  I am a Generative AI Engineer passionate about how we can
                  leverage LLMs and agentic systems today, and what can be
                  achieved with them. Currently I am working full-time at
                  Flutter, deploying agentic workflows to enhance the user
                  experience in ways that were not possible before.
                </p>
                <p>
                  As a recent Computer Science graduate from the University of
                  Warwick, I am also passionate about other areas of tech,
                  including Cloud Computing, Machine Learning and Full-Stack Development, which
                  I explore through{" "}
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link text-secondary"
                    href="https://github.com/oliverbrown1"
                  >
                    personal projects
                  </a>
                  .
                </p>
                <p>
                  In my freetime I still like to practice on the piano and play different games on my PC.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
