"use client";

import { motion } from "motion/react";

type EducationEntry = {
  id: string;
  degree: string;
  school: string;
  dateStart: string;
  dateEnd: string;
  description: string;
};

const educations: EducationEntry[] = [
  {
    id: "ed1",
    degree: "Computer Science BSc",
    school: "University of Warwick",
    dateStart: "2022",
    dateEnd: "2025",
    description:
      "Graduated with a 2:1 and completed a dissertation on applying deep reinforcement learning to speedrunning in 3D games, which sharpened my understanding of training strategy, experimentation, and agent behavior.",
  },
  {
    id: "ed2",
    degree: "IB Diploma",
    school: "Dartford Grammar School",
    dateStart: "2020",
    dateEnd: "2022",
    description:
      "Focused on Mathematics, Physics, and Computer Science at higher level, finishing with 43/45 overall and 7s across all higher-level subjects.",
  },
];

const Education = () => {
  return (
    <article className="editorial-card h-full p-5 lg:p-6">
      <div className="flex h-full flex-col gap-5">
        <div className="space-y-2">
          <p className="section-label">Education</p>
          <p className="text-sm leading-7 text-base-content/72">
            Formal grounding in computer science, with the strongest emphasis on
            learning systems and disciplined technical foundations.
          </p>
        </div>

        <div className="space-y-4">
          {educations.map((education, index) => (
            <div key={education.id}>
              <motion.button
                className="group w-full rounded-[1.4rem] border border-base-content/10 bg-base-100/70 p-5 text-left"
                onClick={() => {
                  const dialog = document.getElementById(
                    education.id
                  ) as HTMLDialogElement | null;
                  dialog?.showModal();
                }}
                transition={{ duration: 0.2 }}
                whileHover={{ y: -2 }}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-2">
                    <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-secondary">
                      {index === 0 ? "Core degree" : "Academic foundation"}
                    </p>
                    <h3 className="text-lg font-semibold text-base-content">
                      {education.degree}
                    </h3>
                    <p className="text-sm leading-6 text-base-content/68">
                      {education.school}
                    </p>
                  </div>
                  <span className="rounded-full border border-secondary/25 bg-secondary/8 px-3 py-1 text-sm text-secondary">
                    {education.dateStart} - {education.dateEnd}
                  </span>
                </div>
              </motion.button>

              <dialog className="modal" id={education.id}>
                <div className="modal-box max-w-2xl rounded-[1.75rem] border border-base-content/10 bg-base-100">
                  <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-secondary">
                    Education
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-base-content">
                    {education.degree}
                  </h3>
                  <p className="mt-1 text-base text-base-content/62">
                    {education.school}
                  </p>
                  <p className="mt-5 text-base leading-8 text-base-content/78">
                    {education.description}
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

export default Education;
