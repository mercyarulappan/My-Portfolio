import React, { useEffect, useState } from 'react'
import { cn } from '../lib/utils';
import { Menu, X } from 'lucide-react';
import Reveal from './Reveal';
import { motion } from "motion/react";
const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact", href: "#contact" },
];
const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("#hero");

    useEffect(() => {
      const handleScroll = () => {
        let current = "#hero";

        navItems.forEach((item) => {
          const section = document.querySelector(item.href);

          if (!section) return;

          const rect = section.getBoundingClientRect();

          if (rect.top <= 150 && rect.bottom >= 150) {
            current = item.href;
          }
        });

        setActiveSection(current);
      };

      window.addEventListener("scroll", handleScroll);
      handleScroll();

      return () => window.removeEventListener("scroll", handleScroll);
    }, []);
  return (
    <div>
      <nav
        className={cn(
          "fixed w-full z-40 transition-all font-bold duration-300 bg-navbarbg/70",
          "py-3",
        )}
      >
        <Reveal>
          <div className="container pt-2 flex items-center justify-between">
            <a
              href="#hero"
              className="font-fantasy text-xl max-xl:mr-4 font-bold text-primary flex items-center h-10"
            >
              <span className="relative z-10 ">
                <span className="text-glow text-foreground">Mercy</span>
                <span>
                  {" "}
                  <i className="fa-solid fa-heart"></i>
                </span>
                <span className="ml-2">Portfolio</span>
              </span>
            </a>

            {/* desktop version */}
            <div className="hidden md:flex space-x-10 mr-24">
              {navItems.map((item, key) => (
                <motion.a
                  key={key}
                  href={item.href}
                  //   className="text-foreground hover:text-primary transition-colors duration-300"
                  //
                  className={cn(
                    "relative text-foreground transition-colors duration-300 hover:text-primary pb-1",
                    activeSection === item.href && "text-primary",
                  )}
                  initial={{
                    opacity: 0,
                    y: -10,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 3,
                  }}
                  transition={{
                    duration: 1.5,
                    delay: key * 0.2,
                  }}
                  viewport={{
                    once: true,
                  }}
                >
                  {item.name}
                  <span
                    className={cn(
                      "absolute left-1/2 -translate-x-1/2 -bottom-1 h-[2px] bg-primary transition-all duration-300",
                      activeSection === item.href ? "w-full" : "w-0",
                    )}
                  />
                </motion.a>
              ))}
            </div>

            {/* mobile version */}
            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="md:hidden p-5 z-50 text-foreground"
              aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <div
              className={cn(
                "fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center",
                "transition-all duration-300 md:hidden",
                isMenuOpen
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none",
              )}
            >
              <div className="flex flex-col space-y-10 text-xl">
                {navItems.map((item, key) => (
                  <a
                    key={key}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={cn(
                      "relative text-foreground transition-colors duration-300 hover:text-primary pb-1",
                      activeSection === item.href && "text-primary",
                    )}
                  >
                    {item.name}
                    <span
                      className={cn(
                        "absolute left-0 -bottom-1 h-[2px] bg-primary transition-all duration-300",
                        activeSection === item.href ? "w-full" : "w-0",
                      )}
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </nav>
    </div>
  );
}

export default Navbar