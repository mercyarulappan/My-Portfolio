import { ArrowUp, Code, Code2 } from "lucide-react";
import React from "react";
import { SiCodechef, SiGeeksforgeeks, SiLeetcode, SiNpm, SiSqlite } from "react-icons/si";
import Reveal from "./Reveal";
import { motion } from "motion/react";
import { FaCodepen } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="py-8 px-6 font-bold bg-footerbg/100 border-t mt-12">
      <Reveal>
        <motion.div
          className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-6"
          initial={{
            opacity: 0,
            y: -10,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 1.0,
          }}
          viewport={{
            once: false,
            amount: 0.2,
          }}
        >
          {/* Left */}
          <div className="flex flex-wrap gap-4">
           
          </div>

          {/* Center */}
          <div>
            <div className="flex justify-center items-center gap-2 text-l text-white">
              <a
                target="_blank"
                href="https://www.geeksforgeeks.org/profile/mercysa"
              >
                <SiGeeksforgeeks className="hover:text-primary cursor-pointer" />
              </a>
              {/* <a href="https://www.codechef.com/users/mercy76" target="_blank">
                <SiCodechef className="hover:text-primary cursor-pointer" />
              </a> */}
              <a href="https://www.npmjs.com/~mercy_sa" target="_blank">
                <SiNpm className="hover:text-primary cursor-pointer" />
              </a>

              <a href="https://codepen.io/Mercy-A-2027" target="_blank">
                <FaCodepen className="hover:text-primary cursor-pointer" />
              </a>
            </div>

            <div className="justify-center items-center gap-2 text-sm pt-6 text-white">
              <span>{new Date().getFullYear()} Mercy</span>
            </div>
          </div>

          {/* Right */}
          <a
            href="#projects"
            className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-white animate-bounce"
          >
            <ArrowUp size={20} />
          </a>
        </motion.div>
      </Reveal>
    </footer>
  );
};

export default Footer;
