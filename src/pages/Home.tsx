import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import ProjectHighlight from "../components/ProjectHighlight";

const Home = () => {

  return (
    <div className="relative font-poppins">
      <Navbar />

      <HeroSection />

      <ProjectHighlight />

      {/* About Section */}
      <section id="about" className="h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex items-center justify-center px-6 md:px-12">
        <div className="text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold text-main mb-6">
            About Me
          </h2>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            I'm a fullstack developer with a passion for creating elegant solutions to complex problems. 
            With experience in React, Node.js, TypeScript, and modern web technologies, I build scalable and user-friendly applications.
          </p>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
            or enjoying coffee while brainstorming the next big idea.
          </p>
          <a
            href="#contacts"
            className="btn-secondary inline-block bg-sub text-white px-8 py-3 rounded-md hover:bg-opacity-90 transition"
          >
            Get to Know Me Better
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacts" className="bg-blue-950 text-white py-24 px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's Connect
          </h2>
          <p className="text-lg text-sky-200 mb-8">
            Have a project in mind or want to collaborate? I'd love to hear from you!
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              href="mailto:your.email@example.com"
              className="bg-primary text-white px-8 py-3 rounded-md hover:bg-primary-hover transition"
            >
              Email Me
            </a>
            <a
              href="#"
              className="bg-sub text-white px-8 py-3 rounded-md hover:bg-opacity-90 transition"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-sky-100 py-8 px-6 md:px-12 text-center">
        <p className="mb-2">� 2026 Mochammad Fauzi | Fullstack Developer</p>
        <p className="text-sm text-sky-300">
          Crafted with ?? using React, TypeScript, and Tailwind CSS
        </p>
      </footer>
    </div>
  );
};

export default Home;
