import { motion } from "framer-motion";
import { FaBriefcase, FaCalendarAlt, FaLaptopCode } from "react-icons/fa";

function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#0B1120] py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center text-5xl font-bold text-white mb-16"
        >
          Work <span className="text-violet-400">Experience</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-violet-500 transition-all"
        >

          <div className="flex items-center gap-4 mb-6">
            <FaBriefcase className="text-4xl text-violet-400" />

            <div>
              <h3 className="text-3xl font-bold text-white">
                Data Science, AI & Machine Learning Intern
              </h3>

              <p className="text-violet-400 text-lg">
                Ardent Compu Tech Pvt. Ltd.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-gray-400 mb-8">
            <FaCalendarAlt />
            Internship
          </div>

          <p className="text-gray-300 leading-8">
            Completed an internship focused on Data Science,
            Artificial Intelligence and Machine Learning.
            Worked on Python programming, data preprocessing,
            machine learning concepts and AI tools while gaining
            practical experience on real-world applications.
          </p>

          <div className="grid md:grid-cols-2 gap-5 mt-10">

            <div className="bg-[#111827] rounded-xl p-5 flex items-center gap-4">
              <FaLaptopCode className="text-violet-400 text-2xl" />
              <span className="text-white">
                Python Programming
              </span>
            </div>

            <div className="bg-[#111827] rounded-xl p-5 flex items-center gap-4">
              <FaLaptopCode className="text-violet-400 text-2xl" />
              <span className="text-white">
                Machine Learning
              </span>
            </div>

            <div className="bg-[#111827] rounded-xl p-5 flex items-center gap-4">
              <FaLaptopCode className="text-violet-400 text-2xl" />
              <span className="text-white">
                Data Analysis
              </span>
            </div>

            <div className="bg-[#111827] rounded-xl p-5 flex items-center gap-4">
              <FaLaptopCode className="text-violet-400 text-2xl" />
              <span className="text-white">
                AI Tools
              </span>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Experience;