
import { motion } from "framer-motion";

import {
  FaJava,
  FaPython,
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaCuttlefish,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiTensorflow,
  SiOpencv,
  SiPandas,
  SiScikitlearn,
  SiTailwindcss,
  SiExpress,
  SiSpringboot,
  SiNumpy,
} from "react-icons/si";

function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "C", icon: <FaCuttlefish /> },
        { name: "Java", icon: <FaJava /> },
        { name: "Python", icon: <FaPython /> },
        { name: "JavaScript", icon: <SiJavascript /> },
      ],
    },
    {
      title: "Web Development",
      skills: [
        { name: "HTML5", icon: <FaHtml5 /> },
        { name: "CSS3", icon: <FaCss3Alt /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss /> },
        { name: "React.js", icon: <FaReact /> },
        { name: "Node.js", icon: <FaNodeJs /> },
        { name: "Express.js", icon: <SiExpress /> },
        { name: "Spring Boot", icon: <SiSpringboot /> },
        { name: "MongoDB", icon: <SiMongodb /> },
        { name: "MySQL", icon: <SiMysql /> },
        { name: "SQL", icon: <SiMysql /> },
      ],
    },
    {
      title: "AI / Machine Learning",
      skills: [
        { name: "Machine Learning", icon: <SiScikitlearn /> },
        { name: "Deep Learning", icon: <SiTensorflow /> },
        { name: "NLP", icon: <FaPython /> },
        { name: "TensorFlow", icon: <SiTensorflow /> },
        { name: "Scikit-Learn", icon: <SiScikitlearn /> },
        { name: "OpenCV", icon: <SiOpencv /> },
        { name: "NumPy", icon: <SiNumpy /> },
        { name: "Pandas", icon: <SiPandas /> },
        { name: "Matplotlib", icon: <FaPython /> },
      ],
    },
    {
      title: "Tools & Technologies",
      skills: [
        { name: "Git", icon: <FaGitAlt /> },
        { name: "GitHub", icon: <FaGithub /> },
      ],
    },
  ];

  return (
    <section id="skills" className="bg-[#08111f] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center text-5xl font-bold text-white mb-16"
        >
          My <span className="text-violet-400">Skills</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-8"
            >
              <h3 className="text-2xl font-semibold text-violet-400 mb-6">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-4">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ scale: 1.08 }}
                    className="flex items-center gap-3 px-5 py-3 rounded-xl bg-[#121c2f] hover:bg-violet-600 transition duration-300 cursor-pointer"
                  >
                    <span className="text-2xl text-white">
                      {skill.icon}
                    </span>
                    <span className="text-white font-medium">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
