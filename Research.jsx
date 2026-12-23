
import { motion } from "framer-motion";

import {
  FaBookOpen,
  FaBrain,
  FaShieldAlt,
  FaDatabase,
  FaNetworkWired,
  FaMicroscope,
  FaCheckCircle,
  FaTrafficLight,
  FaCar,
  FaRobot,
  FaCloudSun,
} from "react-icons/fa";

function Research() {
  const researchPapers = [
    {
      number: "01",
      category: "Cybersecurity & AI",
      title: "Poisoning Attack in Federated Learning for IoT Ecosystem",
      description:
        "This research focuses on studying and analyzing data poisoning attacks in Federated Learning environments for IoT ecosystems. Federated Learning enables multiple IoT devices to collaboratively train machine learning models without sharing raw data. The research explores security challenges and approaches to improve the robustness and reliability of distributed learning systems.",
      details: [
        {
          icon: <FaBrain />,
          title: "Research Domain",
          description: "Artificial Intelligence & Federated Learning",
        },
        {
          icon: <FaDatabase />,
          title: "Dataset",
          description: "CICIoT2023",
        },
        {
          icon: <FaShieldAlt />,
          title: "Research Focus",
          description: "Data Poisoning Attack Detection",
        },
        {
          icon: <FaNetworkWired />,
          title: "Application",
          description: "IoT Network Security",
        },
      ],
      highlights: [
        "Study of Federated Learning architecture and distributed training.",
        "Analysis of data poisoning attacks in IoT environments.",
        "Exploration of machine learning techniques for attack detection.",
        "Focus on improving model reliability and security.",
      ],
      technologies: [
        "Python",
        "Machine Learning",
        "Federated Learning",
        "IoT Security",
        "CICIoT2023",
        "Deep Learning",
        "Data Analysis",
      ],
    },

    {
      number: "02",
      category: "Smart Cities & Intelligent Systems",
      title: "AI-Based Smart Traffic Management System",
      description:
        "This research focuses on developing an intelligent traffic management approach using Artificial Intelligence, Machine Learning and IoT technologies. The system aims to analyze real-time traffic conditions, estimate vehicle density, optimize traffic signal timings and reduce congestion. It also explores environmental monitoring and intelligent emergency vehicle prioritization to improve urban transportation efficiency.",
      details: [
        {
          icon: <FaBrain />,
          title: "Research Domain",
          description: "AI, Machine Learning & Intelligent Systems",
        },
        {
          icon: <FaCar />,
          title: "Application",
          description: "Smart City & Urban Transportation",
        },
        {
          icon: <FaTrafficLight />,
          title: "Research Focus",
          description: "Traffic Prediction & Signal Optimization",
        },
        {
          icon: <FaCloudSun />,
          title: "Data Collection",
          description: "IoT, Traffic & Environmental Monitoring",
        },
      ],
      highlights: [
        "Analysis of real-time vehicle density and traffic flow.",
        "Exploration of LSTM and Temporal CNN for traffic prediction.",
        "Reinforcement Learning for adaptive traffic signal optimization.",
        "Integration of weather, AQI and sound-based IoT monitoring.",
        "Emergency vehicle and public transport prioritization.",
        "Traffic simulation and evaluation using SUMO and TraCI.",
      ],
      technologies: [
        "Python",
        "Machine Learning",
        "LSTM",
        "Temporal CNN",
        "Reinforcement Learning",
        "IoT",
        "SUMO",
        "TraCI",
        "FastAPI",
        "React",
      ],
    },
  ];

  return (
    <section
      id="research"
      className="bg-[#08111f] py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-violet-400 uppercase tracking-[4px] text-sm mb-4">
            Research & Innovation
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Research <span className="text-violet-400">Work</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Exploring Artificial Intelligence, Cybersecurity,
            IoT and intelligent systems through research and innovation.
          </p>
        </motion.div>

        {/* Research Cards */}
        <div className="space-y-10">

          {researchPapers.map((paper, index) => (
            <motion.div
              key={paper.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 md:p-10 hover:border-violet-400/40 transition duration-300"
            >

              {/* Card Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8">

                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    <span className="px-4 py-2 rounded-full bg-violet-500/10 text-violet-400 text-sm">
                      Research {paper.number}
                    </span>

                    <span className="text-gray-400 text-sm">
                      {paper.category}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-white leading-relaxed">
                    {paper.title}
                  </h3>
                </div>

                <FaMicroscope className="text-violet-400 text-5xl hidden md:block shrink-0" />
              </div>

              {/* Description */}
              <p className="text-gray-300 leading-8 mb-10">
                {paper.description}
              </p>

              {/* Overview */}
              <h4 className="text-xl font-semibold text-white mb-6">
                Research Overview
              </h4>

              <div className="grid sm:grid-cols-2 gap-5 mb-10">
                {paper.details.map((item) => (
                  <motion.div
                    key={item.title}
                    whileHover={{ y: -5 }}
                    className="flex items-center gap-4 bg-[#111c2e] border border-white/5 rounded-xl p-5"
                  >
                    <div className="text-violet-400 text-3xl">
                      {item.icon}
                    </div>

                    <div>
                      <h4 className="text-white font-semibold">
                        {item.title}
                      </h4>

                      <p className="text-gray-400 text-sm mt-1">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Highlights */}
              <div className="border-t border-white/10 pt-8">

                <h4 className="text-xl font-semibold text-white mb-6">
                  Research Highlights
                </h4>

                <div className="grid md:grid-cols-2 gap-5">
                  {paper.highlights.map((highlight, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3"
                    >
                      <FaCheckCircle className="text-violet-400 mt-1 shrink-0" />

                      <p className="text-gray-300 leading-7">
                        {highlight}
                      </p>
                    </div>
                  ))}
                </div>

              </div>

              {/* Technologies */}
              <div className="border-t border-white/10 mt-8 pt-8">

                <h4 className="text-xl font-semibold text-white mb-5">
                  Technologies & Research Tools
                </h4>

                <div className="flex flex-wrap gap-3">
                  {paper.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 rounded-lg bg-violet-500/10 border border-violet-400/20 text-violet-300 text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Research;
