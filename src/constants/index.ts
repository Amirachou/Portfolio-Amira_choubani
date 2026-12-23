import type { TNavLink, TService, TTechnology, TExperience, TTestimonial, TProject } from "../types";
import { mobile, web, html, javascript, typescript, reactjs, nodejs, mongodb, git, figma, docker, threejs, carrent, jobit, tripguide } from "../assets";

export const navLinks: TNavLink[] = [
  { id: "about", title: "About" },
  { id: "work", title: "Experience" },
  { id: "tech", title: "Skills" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

const services: TService[] = [
  { title: "AI & Computer Vision", icon: web },
  { title: "XR, AR/VR & Unity Development", icon: mobile },
  { title: "Web & Mobile Engineering", icon: web },
  { title: "Interactive 2D/3D Experiences", icon: mobile },
];

const technologies: TTechnology[] = [
  { name: "C#", icon: typescript },
  { name: "Python", icon: javascript },
  { name: "Unity", icon: web },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "React", icon: reactjs },
  { name: "React Native", icon: mobile },
  { name: "Node.js", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  { name: "Three.js", icon: threejs },
  { name: "Docker", icon: docker },
  { name: "Git", icon: git },
  { name: "Figma", icon: figma },
  { name: "HTML5", icon: html },
];

const experiences: TExperience[] = [
  {
    title: "Game Developer — AI & Unity Development",
    companyName: "Envast / ClassQuiz",
    icon: web,
    iconBg: "#383E56",
    date: "Jul 2025 – Sep 2025",
    points: [
      "Worked on game-development features and interactive learning experiences.",
      "Developed an object-detection / computer-vision workflow for Unity, including model development and integration.",
      "Contributed to AI-assisted features, chatbot workflows and data collection / processing.",
    ],
  },
  {
    title: "External Relations Specialist",
    companyName: "Google Developer Groups on Campus — EPI",
    icon: web,
    iconBg: "#E6DEDD",
    date: "Dates to confirm",
    points: [
      "Supported external communication and relationships with partners and the developer community.",
      "Contributed to the coordination and promotion of campus technology activities.",
    ],
  },
  {
    title: "Web Development Intern",
    companyName: "Prodigy Infotech",
    icon: reactjs,
    iconBg: "#383E56",
    date: "Aug 2024 – Sep 2024",
    points: [
      "Built responsive web interfaces and interactive front-end components.",
      "Practised translating interface requirements into maintainable HTML, CSS and JavaScript.",
    ],
  },
  {
    title: "Front-End Development Intern",
    companyName: "Code Alpha",
    icon: reactjs,
    iconBg: "#E6DEDD",
    date: "Aug 2024 – Sep 2024",
    points: [
      "Developed front-end components and responsive layouts.",
      "Strengthened practical skills in web UI implementation and debugging.",
    ],
  },
  {
    title: "IEEE Student Activities & Event Organising",
    companyName: "IEEE Student Community",
    icon: web,
    iconBg: "#DDEAFB",
    date: "2024 – 2026",
    points: [
      "Helped organise student-facing technical activities and community events.",
      "Collaborated with peers to support event preparation and coordination.",
    ],
  },
  {
    title: "Volunteer",
    companyName: "Tunisian Red Crescent",
    icon: web,
    iconBg: "#FCE4EC",
    date: "2024 – 2026",
    points: [
      "Participated in volunteering and community-support activities.",
    ],
  },
];

const testimonials: TTestimonial[] = [];

const projects: TProject[] = [
  {
    name: "NEUROSCAN-AI",
    description: "A deep-learning medical-imaging project for brain tumour classification and segmentation. The classifier achieved 98.30% test accuracy and 98.35% macro-F1; the U-Net segmentation model reached a Dice score of 0.7903 and IoU of 0.7123 on the reported test evaluation.",
    tags: [
      { name: "Python", color: "text-blue-400" },
      { name: "PyTorch", color: "text-orange-400" },
      { name: "ResNet18", color: "text-purple-400" },
      { name: "U-Net", color: "text-green-400" },
      { name: "Grad-CAM", color: "text-pink-400" },
      { name: "Streamlit", color: "text-yellow-300" },
    ],
    image: tripguide,
    sourceCodeLink: "https://github.com/Amirachou/NEUROSCAN-AI",
  },
  {
    name: "GuideXpress Premium — AI Tourist Assistant",
    description: "An AI-powered tourism assistant combining mobile development, monument recognition and location-aware cultural information, with multilingual interaction and an AR-oriented experience.",
    tags: [
      { name: "React Native", color: "text-blue-400" },
      { name: "TypeScript", color: "text-blue-300" },
      { name: "Python", color: "text-yellow-300" },
      { name: "FastAPI", color: "text-green-400" },
      { name: "YOLOv8", color: "text-purple-400" },
      { name: "AR", color: "text-pink-400" },
    ],
    image: jobit,
    sourceCodeLink: "https://github.com/Amirachou/tourist-ar-app-stable",
  },
  {
    name: "OncoScan Clinic",
    description: "A medical-AI application prototype focused on presenting imaging analysis in a clinician-oriented workflow. Project showcase details and model-specific results will be expanded when the final screenshots and model information are added.",
    tags: [
      { name: "Python", color: "text-blue-400" },
      { name: "AI", color: "text-purple-400" },
      { name: "Streamlit", color: "text-red-300" },
      { name: "Medical Imaging", color: "text-green-400" },
    ],
    image: carrent,
    sourceCodeLink: "https://github.com/Amirachou",
  },
  {
    name: "Unity 2D Tower Defense",
    description: "A 2D game-development project built around gameplay systems, level progression and interactive mechanics.",
    tags: [
      { name: "Unity", color: "text-white" },
      { name: "C#", color: "text-purple-400" },
      { name: "Game Development", color: "text-green-400" },
    ],
    image: tripguide,
    sourceCodeLink: "https://github.com/Amirachou/Tower_Defense_2d",
  },
  {
    name: "2D Animal Quiz",
    description: "An educational quiz game that combines simple game mechanics with an accessible, playful user experience.",
    tags: [
      { name: "Game Development", color: "text-green-400" },
      { name: "2D", color: "text-blue-400" },
    ],
    image: jobit,
    sourceCodeLink: "https://github.com/Amirachou/2d_Animal_Quiz",
  },
];

export { services, technologies, experiences, testimonials, projects };