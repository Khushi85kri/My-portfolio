
import { motion } from "framer-motion";
import {
  FaCertificate,
  FaExternalLinkAlt,
  FaCode,
} from "react-icons/fa";

const certificates = [
  {
    title: "Data Science, AI & Machine Learning Internship",
    issuer: "Ardent Compu Tech Pvt. Ltd.",
    date: "2025",
    image: "/images/certificates/ardent.jpg",
    link: "#",
    icon: <FaCertificate />,
  },
  {
    title: "MERN Stack Development",
    issuer: "Ardent Compu Tech Pvt. Ltd.",
    date: "2024",
    image: "/images/certificates/mern.jpg",
    link: "#",
    icon: <FaCode />,
  },
];

function Certificates() {
  return (
    <section
      id="certificates"
      className="bg-[#08111f] py-24 px-6"
    >
      <div className="max-w-5xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center text-4xl md:text-5xl font-bold text-white mb-5"
        >
          My <span className="text-violet-400">Certificates</span>
        </motion.h2>

        <p className="text-center text-gray-400 mb-16">
          Certifications and professional learning experiences.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/10 hover:border-violet-400/50 transition duration-300"
            >

              <div className="relative overflow-hidden">
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  className="w-full h-56 object-cover hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-7">

                <div className="text-violet-400 text-3xl mb-4">
                  {certificate.icon}
                </div>

                <h3 className="text-xl font-bold text-white leading-relaxed">
                  {certificate.title}
                </h3>

                <p className="text-gray-400 mt-3">
                  {certificate.issuer}
                </p>

                <p className="text-sm text-gray-500 mt-2">
                  {certificate.date}
                </p>

                <a
                  href={certificate.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 mt-6 px-5 py-3 rounded-lg bg-violet-600 hover:bg-violet-700 text-white transition"
                >
                  View Certificate
                  <FaExternalLinkAlt size={13} />
                </a>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certificates;
