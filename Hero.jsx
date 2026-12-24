import heroImage from "../../assets/images/hero/anime-girl.jpg";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Background Image */}
      <img
        src={heroImage}
        alt="Hero Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-violet-600/20 rounded-full blur-[150px]"></div>

      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-fuchsia-600/20 rounded-full blur-[150px]"></div>

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6"
      >

        <p className="text-violet-400 text-lg mb-4">
          Hello, I'm
        </p>

        <h1 className="text-white text-5xl md:text-7xl font-extrabold uppercase tracking-wider">
          KHUSHI KUMARI
        </h1>

        <h2 className="text-gray-300 text-2xl mt-4">
          Final Year CSE Student
        </h2>

        <div className="text-violet-400 text-xl font-semibold mt-6 h-8">
          <TypeAnimation
            sequence={[
              "AI/ML Enthusiast",
              2000,
              "Full Stack Developer",
              2000,
              "Researcher",
              2000,
              "Problem Solver",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </div>

        <p className="max-w-2xl mt-8 text-gray-300 leading-8">
          Passionate about Artificial Intelligence, Machine Learning,
          Full Stack Development, and solving real-world problems
          through innovative technology. I enjoy building intelligent
          applications, conducting AI research, and creating impactful
          software solutions.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-5 mt-10 justify-center">

          <a
            href="/resume.pdf"
            download
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:scale-105 transition-all duration-300 shadow-lg shadow-violet-600/30 text-white"
          >
            📄 Download Resume
          </a>

          <a
            href="#contact"
            className="px-8 py-3 rounded-xl border border-violet-400 hover:bg-violet-500/20 hover:scale-105 transition-all duration-300 text-white"
          >
            📩 Contact Me
          </a>

        </div>

        {/* Social Icons */}
        <div className="flex gap-8 mt-10 text-3xl text-white">

          <a
            href="https://github.com/Khushi85kri"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub className="hover:text-violet-400 hover:scale-125 transition-all duration-300" />
          </a>

          <a
            href="https://www.linkedin.com/in/khushi-kumari-647200305"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin className="hover:text-violet-400 hover:scale-125 transition-all duration-300" />
          </a>

          <a href="mailto:khushi.klyp@gmail.com">
            <FaEnvelope className="hover:text-violet-400 hover:scale-125 transition-all duration-300" />
          </a>

        </div>

      </motion.div>

    </section>
  );
}

export default Hero;