import resume from "../assets/images/projects/resume.png";
import hospital from "../assets/images/projects/hospital.png";
import furniture from "../assets/images/projects/furniture.jpg";
import federated from "../assets/images/projects/federated.png";

const projects = [
  {
    id: 1,
    title: "AI Resume Shortlisting System",
    image: resume,
    description:
      "An AI-powered resume screening system that analyzes resumes using NLP techniques and shortlists the most suitable candidates based on job descriptions.",
    tech: ["Python", "Streamlit", "NLP", "Scikit-learn", "TF-IDF"],
    github: "#",
    live: "#",
  },

  {
    id: 2,
    title: "Poisoning Attack in Federated Learning for IoT",
    image: federated,
    description:
      "A research-based project that analyzes data poisoning attacks in Federated Learning for IoT environments and evaluates defense mechanisms.",
    tech: [
      "Python",
      "Federated Learning",
      "IoT",
      "Machine Learning",
      "TensorFlow",
    ],
    github: "#",
    live: "#",
  },

  {
    id: 3,
    title: "Hospital Management System",
    image: hospital,
    description:
      "A full-stack web application for managing patients, doctors, appointments, authentication, and medical records.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "#",
    live: "#",
  },

  {
    id: 4,
    title: "Online Furniture Shop",
    image: furniture,
    description:
      "A modern e-commerce website for browsing, searching, and purchasing furniture with an attractive user interface.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    github: "#",
    live: "#",
  },
];

export default projects;