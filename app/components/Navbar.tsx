"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [showNavbar, setShowNavbar] = useState(true);
  const [activeSection, setActiveSection] = useState("about");
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const sections = navItems
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection?.target.id) {
          setActiveSection(visibleSection.target.id);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.2, 0.45, 0.7] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const checkScroll = () => {
      const currentScrollY = window.scrollY;
      setShowNavbar(
        currentScrollY <= 96 || currentScrollY < lastScrollYRef.current
      );
      lastScrollYRef.current = currentScrollY;
    };

    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  return (
    <motion.header
      animate={showNavbar ? "visible" : "hidden"}
      className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8"
      initial={false}
      transition={{ duration: 0.24, ease: "easeOut" }}
      variants={{
        hidden: { y: "-110%" },
        visible: { y: "0%" },
      }}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between rounded-full border border-base-content/10 bg-base-100/82 px-4 py-3 shadow-[0_10px_28px_rgba(23,32,51,0.12)] backdrop-blur md:px-6">
        <a
          className="font-mono-ui text-xs tracking-[0.28em] text-secondary sm:text-sm"
          href="#top"
        >
          OLIVERB.WORK
        </a>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-1 rounded-full bg-base-content/5 p-1">
            {navItems.map((item) => {
              const active = activeSection === item.id;

              return (
                <li key={item.id}>
                  <a
                    className={`rounded-full px-3 py-2 text-sm font-medium sm:px-4 ${
                      active
                        ? "bg-primary text-primary-content shadow-sm"
                        : "text-base-content/72 hover:bg-base-content/6"
                    }`}
                    href={`#${item.id}`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </motion.header>
  );
};

export default Navbar;
