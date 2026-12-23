import React from "react";
import { SectionWrapper } from "../../hoc";
import { projects } from "../../constants";
import { ProjectCard } from "../atoms/ProjectCard";
import { Header } from "../atoms/Header";
import { config } from "../../constants/config";

const modelGroups = [
  {
    title: "Medical imaging",
    models: ["ResNet18 — brain tumour image classification", "U-Net — tumour segmentation", "Grad-CAM — visual explanation of model predictions"],
    stack: "PyTorch · Python · Streamlit",
  },
  {
    title: "Object detection & computer vision",
    models: ["YOLOv8 — monument / object detection pipeline", "Custom-trained computer-vision model developed for Unity integration"],
    stack: "Python · YOLOv8 · Unity · C#",
  },
  {
    title: "Local language models",
    models: ["Llama 3.2 3B — local assistant / chatbot workflows", "Qwen 2.5 1.5B — lightweight local language-model experiments"],
    stack: "Ollama · FastAPI · Node.js",
  },
];

const Works = () => {
  return (
    <div id="projects" className="mt-20 flex flex-col items-center px-4 text-center">
      <Header title={config.sections.works.h2} subtitle={config.sections.works.p} />
      <p className="mt-4 max-w-3xl text-[17px] leading-[30px] text-secondary">
        {config.sections.works.content}
      </p>

      <div className="mt-14 flex w-full flex-wrap justify-center gap-7">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} index={index} {...project} />
        ))}
      </div>

      <div className="mt-24 w-full max-w-6xl text-left">
        <p className="text-sm uppercase tracking-[0.25em] text-secondary">Machine learning & AI</p>
        <h3 className="mt-3 text-3xl font-bold text-white">Models I've worked with</h3>
        <p className="mt-4 max-w-3xl leading-7 text-secondary">
          A concise overview of model architectures and AI systems used in my projects. Model names are separated from the applications and tools used to build or serve them.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {modelGroups.map((group) => (
            <article key={group.title} className="rounded-2xl border border-white/10 bg-[#151030] p-6 shadow-card">
              <h4 className="text-lg font-semibold text-white">{group.title}</h4>
              <ul className="mt-5 space-y-3">
                {group.models.map((model) => (
                  <li key={model} className="text-sm leading-6 text-secondary">• {model}</li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-5 text-purple-300">{group.stack}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Works, "work");