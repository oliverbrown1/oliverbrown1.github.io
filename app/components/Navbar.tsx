"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react"
import Link from "next/link";

type NavbarProps = {
  buttonOnClick: () => void;
};

const Navbar = ({ buttonOnClick }: NavbarProps) => {
  const [showNavbar, setShowNavbar] = useState(true);
  const [activeTab, setActiveTab] = useState("")
  const lastScrollYRef = useRef(0);

  const enableTab = (tabName: string) => {
    setActiveTab(tabName);
  };

  const aboutNav = () => {
    setActiveTab("about");
    buttonOnClick();
  };

  useEffect(() => {
    const checkScroll = () => {
      const currentScrollY = window.scrollY;
      setShowNavbar(currentScrollY <= 1000 || currentScrollY < lastScrollYRef.current);
      lastScrollYRef.current = currentScrollY;
    };

    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  return (
    <motion.div
      animate = {showNavbar ? "visible" : "hidden"}
      transition = {{
        duration : 0.2
      }}
      variants={{
        hidden : {
            y : "-80%"
        },
        visible : {
            y : "0%"
        }
      }}
      className="navbar fixed top-0 z-30 w-full bg-base-200/88 px-6 pt-3 shadow-[0_10px_32px_rgba(2,6,23,0.25)] backdrop-blur"
    >
      {/* <header className="navbar fixed top-0 z-30 w-full bg-base-200 px-6 shadow-sm pt-3"> */}
        <div className="flex-1">
          <Link className="font-mono text-sm md:text-lg font-semibold tracking-[0.24em] text-secondary" href="/">
            www.oliverb.work
          </Link>
        </div>
        <nav className="flex-none">
          <ul className="menu menu-horizontal gap-1 rounded-full border border-base-300/60 bg-base-100/40 p-1 text-sm font-medium md:text-base">
            <li>
                <a href="#about" onClick={aboutNav} className={`rounded-full hover:text-primary-focus ${activeTab === "about" ? "bg-primary/16 text-secondary font-bold" : ""}`}>
                About
               </a>
            </li>
            <li>
              <a href="#portfolio" className={`rounded-full hover:text-primary-focus ${activeTab === "portfolio" ? "bg-primary/16 text-secondary font-bold" : ""}`} onClick={() => enableTab("portfolio")}>
                Portfolio
              </a>
            </li>
            <li>
              <a href="#contact" className={`rounded-full hover:text-primary-focus ${activeTab === "contact" ? "bg-primary/16 text-secondary font-bold" : ""}`} onClick={() => enableTab("contact")}>
                Contact
              </a>
            </li>
          </ul>
        </nav>
      {/* </header> */}
    </motion.div>
  );
};

export default Navbar
