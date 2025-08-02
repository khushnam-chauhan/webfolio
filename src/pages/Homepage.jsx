import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Typed from 'typed.js';

import Navbar from "../components/Navbar";
import About from "../components/About";
import Hero from "../components/Hero";

gsap.registerPlugin(ScrollTrigger);

const Homepage = () => {
  const iconsRef = useRef([]);
  const typedRef = useRef(null);

  useEffect(() => {
      const skills = [];

    const typed = new Typed(typedRef.current, {
      strings: ['Frontend Magic...', 'AI Innovation...', 'Database Wizardry....', 'Backend Architecture....', 'UI/UX Artistry...'],
      typeSpeed: 80, 
      backSpeed: 60,
      loop: true,
      showCursor: true,
      cursorChar: '|',
      backDelay: 1500,
    });

    // GSAP animations for icons
    iconsRef.current.forEach((icon, index) => {
      gsap.fromTo(
        icon,
        { y: -100, opacity: 0, scale: 1.15 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: index * 0.15,
          ease: "power2.out",
          scale: 0.85,
          scrollTrigger: {
            trigger: icon,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => {
      typed.destroy(); 
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black">
      <Navbar />
      
      {/* Enhanced Typing Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 blur-3xl"></div>
        <div className="relative z-10 text-center py-12 px-4">
          <h2 className="text-white font-light flex justify-center items-center md:text-4xl text-2xl tracking-wide">
            <span className="mr-3 text-gray-300">Ask me about</span>
            <span 
              ref={typedRef} 
              className="text-transparent font-bold bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 min-w-[200px] text-left"
            ></span>
          </h2>
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </div>
      </div>

      {/* Main Hero Section */}
      <section className="relative flex flex-col items-center min-h-[400px] justify-center ">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 text-center max-w-4xl">
          <div className="mb-8">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Hi there,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                I'm Khushnam
              </span>
            </h1>
            <h2 className="text-2xl md:text-5xl font-light text-white">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-purple-600">
                Self-proclaimed Code Conjurer!
              </span>{" "}
              <br />
            </h2>
          </div>
            <p className="font-bold text-white">Summoning solutions with a wand of curly braces.</p>
         
        </div>

        {/* Skills Icons - Keeping original positions and images */}
        <img
          ref={(el) => (iconsRef.current[0] = el)}
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
          alt="Python"
          className="w-10 h-10 md:w-20 md:h-24 md:block icon absolute top-5 left-12 rotate-12 hover:cursor-pointer hover:scale-110 transition-transform duration-300"
        />
        <img
          ref={(el) => (iconsRef.current[1] = el)}
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
          alt="Java"
          className="w-10 h-10 md:w-20 md:h-24 md:block icon absolute top-5 right-12 -rotate-12 hover:scale-110 transition-transform duration-300"
        />
        <img
          ref={(el) => (iconsRef.current[2] = el)}
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
          alt="HTML5"
          className="w-10 h-10 md:w-20 md:h-24 md:block icon absolute bottom-10 left-24 rotate-12 hover:scale-110 transition-transform duration-300"
        />
        <img
          ref={(el) => (iconsRef.current[3] = el)}
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
          alt="CSS3"
          className="w-10 h-10 md:w-20 md:h-24 md:block icon absolute bottom-10 right-24 -rotate-12 hover:scale-110 transition-transform duration-300"
        />
        <img
          ref={(el) => (iconsRef.current[4] = el)}
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
          alt="JavaScript"
          className="w-10 h-10 md:w-20 md:h-24 hidden md:block icon absolute -bottom-36 left-24 -rotate-12 hover:scale-110 transition-transform duration-300"
        />
        <img
          ref={(el) => (iconsRef.current[5] = el)}
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
          alt="MongoDB"
          className="w-10 h-10 md:w-20 md:h-24 md:block icon absolute -bottom-24 right-6 md:right-1/4 -rotate-12 hover:scale-110 transition-transform duration-300"
        />
        <img
          ref={(el) => (iconsRef.current[6] = el)}
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg"
          alt="Express"
          className="invert w-10 h-10 md:w-20 md:h-24 md:block icon absolute -bottom-24 left-6 md:left-1/3 rotate-12 hover:scale-110 transition-transform duration-300"
        />
        <img
          ref={(el) => (iconsRef.current[7] = el)}
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
          alt="React"
          className="w-10 h-10 md:w-20 md:h-24 md:block icon absolute top-24 right-1 md:-top-10 md:right-1/4 hover:scale-110 transition-transform duration-300"
        />
        <img
          ref={(el) => (iconsRef.current[8] = el)}
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
          alt="Node.js"
          className="w-10 h-10 md:w-20 md:h-24 md:block icon absolute top-24 left-1 -rotate-12 md:-top-10 md:left-1/4 hover:scale-110 transition-transform duration-300"
        />
        <img
          ref={(el) => (iconsRef.current[9] = el)}
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
          alt="Git"
          className="w-10 h-10 md:w-20 md:h-24 hidden md:block icon absolute -bottom-36 right-24 -rotate-12 hover:scale-110 transition-transform duration-300"
        />
        <img
          ref={(el) => (iconsRef.current[10] = el)}
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"
          alt="MySQL"
          className="w-10 h-10 md:w-20 md:h-24 hidden md:block icon absolute -bottom-4 left-1/2 hover:scale-110 transition-transform duration-300"
        />
      </section>

      {/* Enhanced About Section Container */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent"></div>
        <div className="relative z-10 px-6 py-24 mt-24">
          <About />
        </div>
      </div>
      
      <Hero />
    </div>
  );
};

export default Homepage;
