import type { TConfig } from "../types";

export const config: TConfig = {
  html: {
    title: "Amira Choubani | AI, XR & Software Engineer",
    fullName: "Amira Choubani",
    email: "chouamira10@gmail.com",
  },
  hero: {
    name: "Amira Choubani",
    p: [
      "AI, XR & Software Engineer",
      "Building intelligent applications, computer-vision systems and interactive 3D experiences.",
    ],
  },
  contact: {
    p: "Have a project or opportunity in mind?",
    h2: "Let's connect.",
    form: {
      name: { span: "Your Name", placeholder: "What's your name?" },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: { span: "Your Message", placeholder: "Tell me about it..." },
    },
  },
  links: {
    github: "https://github.com/Amirachou",
    linkedin: "https://www.linkedin.com/in/amira-choubani-66b20b233/",
    resume: "",
  },
  sections: {
    about: {
      p: "A little about me",
      h2: "Engineering ideas into experiences.",
      content: `I'm an AI, XR and Software Engineer with a software engineering background and a focus on building practical, human-centred technology. My work spans machine learning and computer vision, Unity-based games and immersive experiences, mobile and web applications, and 3D interaction. I enjoy taking a problem from research and prototyping through implementation, testing and delivery — combining technical depth with thoughtful user experience.`,
    },
    experience: {
      p: "Where I've contributed",
      h2: "Experience & involvement.",
    },
    works: {
      p: "Selected work",
      h2: "Projects & AI models.",
      content: `A selection of engineering projects across medical AI, computer vision, augmented reality, virtual reality, mobile development and games. Each entry highlights the problem, the technologies and the work behind the result.`,
    },
  },
};