import { useEffect, useState } from "react";

const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoaded(true), 50);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <section
      id="home"
      className="relative h-screen bg-slate-950 overflow-hidden flex items-center justify-center px-6 md:px-12"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-10 top-16 h-72 w-72 rounded-full blur-[120px] bg-[radial-gradient(circle_at_30%_30%,rgba(56,189,248,0.5),transparent_55%)] animate-aurora" />
        <div className="absolute right-8 top-28 h-64 w-64 rounded-full blur-[140px] bg-[radial-gradient(circle_at_20%_20%,rgba(52,211,153,0.42),transparent_50%)] animate-aurora animation-delay-200" />
        <div className="absolute left-1/2 bottom-24 h-72 w-72 -translate-x-1/2 rounded-full blur-[160px] bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.35),transparent_55%)] animate-aurora animation-delay-400" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(15,23,42,0.75),transparent_45%),radial-gradient(circle_at_bottom,rgba(30,41,59,0.7),transparent_35%)]" />
      </div>
      <div className="relative text-center max-w-3xl">
        <h1
          className={`text-4xl md:text-6xl font-bold text-white mb-4 transition-all duration-1000 ease-out ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"}`}
          style={{ transitionDelay: "0.15s" }}
        >
          Welcome to My Portfolio
        </h1>
        <p
          className={`text-xl md:text-2xl text-sky-200 mb-8 transition-all duration-1000 ease-out ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"}`}
          style={{ transitionDelay: "0.35s" }}
        >
          Hi, I'm Mochammad Fauzi, a passionate Fullstack Developer crafting
          beautiful and functional web experiences.
        </p>
        <p
          className={`text-lg text-sky-300 transition-all duration-1000 ease-out ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"}`}
          style={{ transitionDelay: "0.55s" }}
        >
          Explore my work, learn about my skills, and let's connect to build
          something amazing together.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
