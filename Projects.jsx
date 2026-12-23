import { motion } from "framer-motion";
import projects from "../../data/projects";

function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#0B1120] py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-white mb-16">
          My <span className="text-violet-400">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {projects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/10"
            >

              <img
                src={project.image}
                alt={project.title}
                className="w-full h-60 object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="text-gray-400 mt-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 bg-violet-600 rounded-full text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mt-8">

                  <a
                    href={project.github}
                    className="px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700"
                  >
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    className="px-5 py-2 rounded-lg border border-violet-500 hover:bg-violet-600"
                  >
                    Live Demo
                  </a>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;