import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaCode,
} from "react-icons/fa";

function CodingProfiles() {
  return (
    <section
      id="coding"
      className="bg-[#08111f] py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold text-center text-white mb-16"
        >
          Coding <span className="text-violet-400">Profiles</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">

          {/* GitHub */}
          <a
            href="https://github.com/Khushi85kri"
            target="_blank"
            rel="noreferrer"
            className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-violet-500 hover:-translate-y-2 transition-all"
          >
            <FaGithub className="text-5xl text-violet-400 mb-5" />

            <h3 className="text-2xl font-bold text-white">
              GitHub
            </h3>

            <p className="text-gray-400 mt-3">
              View my projects, repositories and contributions.
            </p>
          </a>

          {/* LeetCode */}
          <a
            href="https://leetcode.com/"
            target="_blank"
            rel="noreferrer"
            className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-violet-500 hover:-translate-y-2 transition-all"
          >
            <FaCode className="text-5xl text-violet-400 mb-5" />

            <h3 className="text-2xl font-bold text-white">
              LeetCode
            </h3>

            <p className="text-gray-400 mt-3">
              Solving Data Structures & Algorithms problems.
            </p>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/khushi-kumari-647200305"
            target="_blank"
            rel="noreferrer"
            className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-violet-500 hover:-translate-y-2 transition-all"
          >
            <FaLinkedin className="text-5xl text-violet-400 mb-5" />

            <h3 className="text-2xl font-bold text-white">
              LinkedIn
            </h3>

            <p className="text-gray-400 mt-3">
              Connect with me professionally.
            </p>
          </a>

        </div>

      </div>
    </section>
  );
}

export default CodingProfiles;