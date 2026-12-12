import { ArrowDown, Smile } from 'lucide-react';
import React from 'react'
import { motion } from "motion/react";
import "@fortawesome/fontawesome-free/css/all.min.css";

const HeroSection = () => {
  const name = "Mercy";
  return (
    <div>
      <motion.section
        id="hero"
        className="relative min-h-screen flex flex-row items-center justify-center px-4"
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1.0,
        }}
      >
        <div className="container max-w-5xl mx-auto text-center z-10">
          <div className="flex flex-col min-[540px]:flex-row gap-6 items-center justify-center">
            <div className="w-full min-[542px]:w-auto">
              <h1 className="flex flex-col max-[540px]:items-center items-start text-5xl md:text-7xl font-bold tracking-tight ">
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  Hi, I'm{" "}
                </motion.span>
                <div className="whitespace-nowrap">
                  {name.split("").map((letter, index) => (
                    <motion.span
                      key={index}
                      className="font-rounded-700 text-primary inline-block"
                      initial={{
                        opacity: 0,
                        y: 60,
                        scale: 0.3,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      transition={{
                        delay: 0.4 + index * 0.12,
                        duration: 0.45,
                        type: "spring",
                        stiffness: 250,
                        damping: 10,
                      }}
                    >
                      {letter}
                    </motion.span>
                  ))}

                  <motion.span
                    className="text-gradient ml-3 inline-flex items-center m-10"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                  >
                    A
                  </motion.span>
                </div>
                {/* <i className="fa-regular fa-face-smile-wink ml-2"></i> */}
              </h1>
            </div>

            <div>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3 mb-8">
                Turning ideas into interactive digital experiences with Java,
                DSA, SQL, and modern web technologies. I enjoy crafting fast,
                scalable applications and solving challenges — one line of code
                at a time.
              </p>

              <div className="pt-4 opacity-0 animate-fade-in-delay-4">
                <a href="#projects" className="cosmic-button">
                  View My Projects
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
          <span className="text-sm text-muted-foreground mb-2">Scroll</span>
          <a href="#about">
            <ArrowDown className="h-5 w-5 text-primary" />
          </a>
        </div>
      </motion.section>
    </div>
  );
}

export default HeroSection