"use client";

import { motion } from "motion/react";

type ExperienceEntry = {
  id: string;
  role: string;
  company: string;
  dateStart: string;
  dateEnd: string;
  description: string;
};

const experiences: ExperienceEntry[] = [
  {
    id: "exp1",
    role: "Generative AI Engineer",
    company: "Flutter Entertainment",
    dateStart: "Sept 2025",
    dateEnd: "Now",
    description:
      "Working in the R&D Disruptive Innovation team on multimodal and agentic product ideas, with a focus on turning model capability into user experience improvements that actually hold up in practice.",
  },
  {
    id: "exp2",
    role: "Software Developer Intern",
    company: "AVEVA",
    dateStart: "June 2024",
    dateEnd: "Aug 2024",
    description:
      "Built a RAG-style assistant for E3D, grounding model responses in product documentation and learning where workflow design matters just as much as retrieval quality.",
  },
  {
    id: "exp3",
    role: "Tech Tutor",
    company: "Funtech",
    dateStart: "July 2023",
    dateEnd: "Sept 2023",
    description:
      "Led Python teaching for students across multiple age groups, building a habit of making technical ideas clear and usable for different audiences.",
  },
];

const Experience = () => {
  return (
    <article className="editorial-card h-full p-5 lg:p-6">
      <div className="flex h-full flex-col gap-5">
        <div className="space-y-2">
          <p className="section-label">Experience</p>
          <p className="text-sm leading-7 text-base-content/72">
            Roles that connect model capability, implementation detail, and the
            quality bar users actually notice.
          </p>
        </div>

        <div className="space-y-4">
          {experiences.map((experience, index) => (
            <div key={experience.id}>
              <motion.button
                className="group w-full rounded-[1.4rem] border border-base-content/10 bg-base-100/70 p-5 text-left"
                onClick={() => {
                  const dialog = document.getElementById(
                    experience.id
                  ) as HTMLDialogElement | null;
                  dialog?.showModal();
                }}
                transition={{ duration: 0.2 }}
                whileHover={{ y: -2 }}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-2">
                    <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-secondary">
                      {index === 0 ? "Current role" : "Previous role"}
                    </p>
                    <h3 className="text-lg font-semibold text-base-content">
                      {experience.role}
                    </h3>
                    <p className="text-sm leading-6 text-base-content/68">
                      {experience.company}
                    </p>
                  </div>
                  <span className="rounded-full border border-secondary/25 bg-secondary/8 px-3 py-1 text-sm text-secondary">
                    {experience.dateStart} - {experience.dateEnd}
                  </span>
                </div>
              </motion.button>

              <dialog className="modal" id={experience.id}>
                <div className="modal-box max-w-2xl rounded-[1.75rem] border border-base-content/10 bg-base-100">
                  <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-secondary">
                    Experience
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-base-content">
                    {experience.role}
                  </h3>
                  <p className="mt-1 text-base text-base-content/62">
                    {experience.company}
                  </p>
                  <p className="mt-5 text-base leading-8 text-base-content/78">
                    {experience.description}
                  </p>
                  <div className="modal-action">
                    <form method="dialog">
                      <button className="btn btn-primary rounded-full px-5">
                        Close
                      </button>
                    </form>
                  </div>
                </div>
                <form className="modal-backdrop" method="dialog">
                  <button type="submit">close</button>
                </form>
              </dialog>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
};

export default Experience;
