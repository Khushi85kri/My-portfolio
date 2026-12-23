import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#0B1120] py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center text-5xl font-bold text-white mb-16"
        >
          Contact <span className="text-violet-400">Me</span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10"
          >
            <h3 className="text-3xl font-bold text-white mb-6">
              Let's Connect
            </h3>

            <p className="text-gray-400 leading-8 mb-8">
              I am always open to discussing AI/ML projects,
              research opportunities, internships, and software
              development work.
            </p>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-violet-400 text-2xl" />
                <span className="text-gray-300">
                  khushi.klyp@gmail.com
                </span>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-violet-400 text-2xl" />
                <span className="text-gray-300">
                  West Bengal, India
                </span>
              </div>

            </div>

            {/* Social Icons */}
            <div className="flex gap-6 mt-10 text-3xl text-white">

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub className="hover:text-violet-400 duration-300" />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin className="hover:text-violet-400 duration-300" />
              </a>

              <a href="mailto:khushi.klyp@gmail.com">
                <FaEnvelope className="hover:text-violet-400 duration-300" />
              </a>

            </div>

          </motion.div>

          {/* Right Side */}
          <motion.form
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 space-y-6"
          >

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl bg-[#111827] text-white outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-xl bg-[#111827] text-white outline-none"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              className="w-full p-4 rounded-xl bg-[#111827] text-white outline-none"
            ></textarea>

            <button
              className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:scale-105 transition-all"
            >
              Send Message
            </button>

          </motion.form>

        </div>

      </div>
    </section>
  );
}

export default Contact;