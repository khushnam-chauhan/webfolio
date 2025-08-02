import React, { useEffect, useRef, useState } from "react";
import { Globe, Code, Sparkles, ArrowRight, Brain, Zap, Mouse } from "lucide-react";

function About() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [currentCard, setCurrentCard] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);

  const skillCards = [
    { 
      icon: Code, 
      title: "Code Alchemy", 
      desc: "Transforming caffeine and late-night ideas into production-ready magic",
      color: "from-emerald-400 to-cyan-400",
      delay: 0
    },
    { 
      icon: Sparkles, 
      title: "Digital Craftsmanship", 
      desc: "Sculpting interfaces so smooth, users forget they're using technology",
      color: "from-purple-400 to-pink-400",
      delay: 200
    },
    { 
      icon: Brain, 
      title: "AI Whisperer", 
      desc: "Making machines think they're clever while keeping humans in control",
      color: "from-orange-400 to-red-400",
      delay: 400
    },
    { 
      icon: Zap, 
      title: "Speed Demon", 
      desc: "Optimizing everything until loading screens become extinct",
      color: "from-yellow-400 to-orange-400",
      delay: 600
    }
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e) => {
      setMousePos({ 
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCard((prev) => (prev + 1) % skillCards.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      ref={sectionRef}
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden"
    >
      {/* Dynamic Background */}
      <div 
        className="absolute inset-0 transition-all duration-300"
        style={{
          background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-emerald-500/5"></div>
      </div>

      {/* Parallax Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-60"
            style={{
              left: `${20 + (i * 8)}%`,
              top: `${10 + (i * 7)}%`,
              transform: `translateY(${scrollY * (0.1 + i * 0.02)}px) scale(${1 + Math.sin(Date.now() * 0.001 + i) * 0.3})`,
              transition: 'transform 0.1s ease-out'
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 px-6 md:px-16 py-20">
        {/* Hero Section with Staggered Animation */}
        <div className="text-center mb-20">
          <div className={`transform transition-all duration-1000 ${
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
          }`}>
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30 mb-8 backdrop-blur-sm">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-blue-300 font-medium">Brewing fresh ideas & accepting new challenges</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              Where creativity meets
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400">
                code wizardry
              </span>
              <Globe 
                className="inline-block ml-4 w-16 h-16 text-blue-400" 
                style={{ 
                  transform: `rotate(${scrollY * 0.1}deg)`,
                  filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))'
                }} 
              />
            </h1>
          </div>
        </div>

        {/* Cards Grid with Magnetic Hover */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {skillCards.map((card, index) => {
            const Icon = card.icon;
            const isActive = currentCard === index;
            
            return (
              <div
                key={index}
                className={`group relative transform transition-all duration-700 ${
                  isInView ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                } hover:scale-105 hover:-translate-y-2`}
                style={{ 
                  transitionDelay: `${card.delay}ms`,
                  transform: `translateY(${Math.sin(Date.now() * 0.001 + index) * 2}px)`
                }}
                onMouseEnter={() => setCurrentCard(index)}
              >
                {/* Glow Effect */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${card.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                
                <div className={`relative bg-slate-800/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 h-full transition-all duration-500 ${
                  isActive ? 'border-blue-400/50 bg-slate-800/80' : 'group-hover:border-slate-600/70'
                }`}>
                  <Icon className={`w-8 h-8 mb-4 transition-all duration-500 ${
                    isActive ? 'text-blue-400 scale-110' : 'text-slate-400 group-hover:text-white'
                  }`} />
                  <h3 className={`text-lg font-semibold mb-2 transition-colors duration-500 ${
                    isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                  }`}>
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors duration-500">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Split Content with Parallax */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Interactive Content */}
          <div 
            className={`transform transition-all duration-1000 delay-300 ${
              isInView ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'
            }`}
            style={{ transform: `translateX(${scrollY * -0.05}px)` }}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl opacity-50"></div>
              
              <div className="relative bg-slate-800/40 backdrop-blur-2xl border border-slate-700/30 rounded-3xl p-8">
                <h2 className="text-3xl font-bold text-white mb-6">
                  I don't just ship code — I craft digital experiences
                </h2>
                <p className="text-slate-300 leading-relaxed mb-8">
                  Every pixel has a purpose, every function tells a story. I believe 
                  the best technology disappears into the background, leaving users 
                  with pure delight and seamless interactions that just... work.
                </p>
                
                {/* Tech Stack with Floating Animation */}
                <div className="flex flex-wrap gap-3">
                  {['React', 'Node.js', 'MongoDB', 'Express', 'TypeScript', 'AI/ML'].map((tech, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-slate-700/50 to-slate-800/50 border border-slate-600/30 rounded-full text-sm text-slate-300 backdrop-blur-sm hover:border-blue-400/50 hover:text-blue-300 transition-all duration-300 hover:scale-110"
                      style={{ 
                        animationDelay: `${index * 100}ms`,
                        transform: `translateY(${Math.sin(Date.now() * 0.002 + index) * 1}px)`
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Main Description with Wave Animation */}
          <div 
            className={`transform transition-all duration-1000 delay-500 ${
              isInView ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
            }`}
            style={{ transform: `translateX(${scrollY * 0.03}px)` }}
          >
            <div className="relative">
              {/* Animated Border */}
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 rounded-3xl opacity-20 blur-xl animate-pulse"></div>
              
              <div className="relative bg-slate-800/30 backdrop-blur-2xl border border-slate-700/40 rounded-3xl p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex gap-1">
                    <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse delay-150"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse delay-300"></div>
                  </div>
                  <span className="text-slate-400 font-mono text-sm">developer_profile.md</span>
                </div>

                <div className="space-y-6 text-slate-200">
                  <div className="group">
                    <h3 className="text-xl font-semibold text-blue-400 mb-3 group-hover:text-blue-300 transition-colors">
                      # The Developer
                    </h3>
                    <p className="leading-relaxed">
                      I'm a passionate <span className="text-emerald-400 font-semibold">full-stack engineer</span> who 
                      lives and breathes the <span className="text-purple-400 font-semibold">MERN ecosystem</span>. 
                      My sweet spot? Building web applications that scale effortlessly and interfaces that feel like magic.
                    </p>
                  </div>

                  <div className="group">
                    <h3 className="text-xl font-semibold text-purple-400 mb-3 group-hover:text-purple-300 transition-colors">
                      # The Explorer
                    </h3>
                    <p className="leading-relaxed">
                      I thrive on solving complex puzzles and creating <span className="text-orange-400 font-semibold">beautiful, functional designs</span>. 
                      Currently diving deep into <span className="text-yellow-400 font-semibold">artificial intelligence</span> — 
                      building voice interfaces, conversational bots, and systems that understand human nuance.
                    </p>
                  </div>

                  <div className="group">
                    <h3 className="text-xl font-semibold text-emerald-400 mb-3 group-hover:text-emerald-300 transition-colors">
                      # The Mission
                    </h3>
                    <p className="leading-relaxed">
                      Bridging the gap between cutting-edge technology and human emotion. 
                      I create digital experiences that don't just work — they inspire, 
                      delight, and make people's lives genuinely better.
                    </p>
                  </div>
                </div>

                {/* Floating Action Button */}
                <div className="mt-8">
                  <a
                    href="https://drive.google.com/file/d/1H-RSI-kfHZmJuHWltfgaQl0mImk_FMfv/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-2xl font-semibold text-white transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    <span className="relative">Check Out</span>
                    <ArrowRight className="relative w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        

        {/* Side Navigation Dots */}
        <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-20">
          <div className="flex flex-col gap-3">
            {skillCards.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentCard(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentCard === index 
                    ? 'bg-blue-400 scale-125 shadow-lg shadow-blue-400/50' 
                    : 'bg-white/30 hover:bg-white/50 hover:scale-110'
                }`}
              ></button>
            ))}
          </div>
        </div>

        {/* Morphing Background Shapes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div 
            className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl transition-all duration-1000"
            style={{
              left: `${20 + Math.sin(scrollY * 0.001) * 20}%`,
              top: `${30 + Math.cos(scrollY * 0.001) * 15}%`,
              transform: `scale(${1 + Math.sin(scrollY * 0.002) * 0.3})`
            }}
          ></div>
          <div 
            className="absolute w-80 h-80 bg-purple-500/10 rounded-full blur-3xl transition-all duration-1000"
            style={{
              right: `${10 + Math.cos(scrollY * 0.0015) * 25}%`,
              bottom: `${20 + Math.sin(scrollY * 0.0015) * 20}%`,
              transform: `scale(${0.8 + Math.cos(scrollY * 0.002) * 0.4})`
            }}
          ></div>
        </div>

        {/* Scroll-triggered Text Reveal */}
        <div className="mt-22 text-center">
          <div 
            className="text-4xl md:text-6xl font-light text-white/80 transition-all duration-1000"
            style={{
              transform: `translateY(${Math.max(0, scrollY * 0.05)}px)`,
              opacity: Math.max(0.3, 1 - scrollY * 0.001)
            }}
          >
            Ready to build something
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-normal">
              extraordinary?
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
