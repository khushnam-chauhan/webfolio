import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import { gsap } from "gsap";
import p1 from '../public/p1.png';
import p2 from '../public/p2.png';
import p3 from '../public/p3.jpg';
import p4 from '../public/p4.png';
import p5 from '../public/p5.png';
import p6 from '../public/p6.png';

const Projectpage = () => {
  useEffect(() => {
    gsap.fromTo(
      ".gallery-img",
      { opacity: 0 },
      { opacity: 1, duration: 2, stagger: 0.3 }
    );
  }, []);

  return (
    <>
      <Navbar />
      <section className="text-white text-xs md:text-lg">
        <div className="mx-auto max-w-screen-xl px-4">
          <div className="md:flex flex-wrap">
            <div className="flex flex-wrap md:w-1/2">
              
              <div className="relative hidden md:p-2 p-1 w-1/2"></div>
              
              <div className="relative md:p-2 p-1 w-full">
                <img
                  alt="gallery"
                  className="gallery-img w-full h-full object-cover object-center block"
                  src={p1}
                />
                <div className="overlay justify-center cursor-pointer">
                  <p className="p-4 tracking-wide">A centralized platform built for the Career Development Cell (CDC) of my university to streamline the sharing of job opportunities and training programs.</p>
                  <button type="button" class="text-black bg-white font-medium text-sm px-2 py-1 md:px-5 md:py-2.5">
                    <a href="https://cdc.soet-krmu.com/" target="_blank" rel="noopener noreferrer">Explore</a>
                  </button>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap md:w-1/2">
              <div className="relative md:p-2 p-1 w-full">
                <img
                  alt="gallery"
                  className="gallery-img w-full h-full object-cover object-center block"
                  src={p3}
                />
                <div className="overlay justify-center cursor-pointer">
                  <p className="p-4 tracking-wide">A competitive, gamified coding platform designed to boost engagement through live collaboration, real-time feedback, and ranked performance.</p>
                  <button type="button" class="text-black bg-white font-medium text-sm px-2 py-1 md:px-5 md:py-2.5">
                    <a href="https://codearena-o64w.onrender.com/" target="_blank" rel="noopener noreferrer">Explore</a>
                  </button>
                </div>
              </div>
              
              
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Projectpage;
