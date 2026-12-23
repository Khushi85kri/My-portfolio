import profileImage from "../../assets/images/profile/profile-photo.jpeg";
import { motion } from "framer-motion";
import { FaGraduationCap, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";

function About() {
  return (
    <section
      id="about"
      className="bg-[#0B1120] py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold text-center text-white mb-16"
        >
          About <span className="text-violet-400">Me</span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >
            <div className="relative">

              <div className="absolute inset-0 bg-violet-600 blur-3xl opacity-20 rounded-full"></div>

              <img
                src={profileImage}
                alt="Khushi"
                className="relative w-[330px] rounded-3xl border-4 border-violet-500 shadow-2xl"
              />

            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h3 className="text-4xl font-bold text-white mb-6">
              Khushi Kumari
            </h3>

            <p className="text-gray-300 leading-8 text-lg">
              I am a Final Year Computer Science & Engineering student with
              a strong interest in Artificial Intelligence, Machine Learning,
              Full Stack Development and solving real-world problems through
              technology.
            </p>

            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4 text-gray-300">
                <FaGraduationCap className="text-violet-400 text-xl" />
                Final Year CSE Student
              </div>

              <div className="flex items-center gap-4 text-gray-300">
                <FaMapMarkerAlt className="text-violet-400 text-xl" />
                West Bengal, India
              </div>

              <div className="flex items-center gap-4 text-gray-300">
                <FaEnvelope className="text-violet-400 text-xl" />
                khushi.klyp@gmail.com
              </div>

            </div>

            <button className="mt-10 px-8 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white hover:scale-105 duration-300">
              Download CV
            </button>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default About;