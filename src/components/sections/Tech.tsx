import { SectionWrapper } from "../../hoc";
import { useLang } from "../../i18n";
import { Header } from "../atoms/Header";

const skillGroups = [
  {
    title: "skillXRTitle",
    description: "skillXRDescription",
    skills: ["Unity", "C#", "XR / VR", "Augmented Reality", "Gameplay Systems", "Enemy AI"],
    index: "01",
  },
  {
    title: "skillAITitle",
    description: "skillAIDescription",
    skills: ["Python", "PyTorch", "OpenCV", "Computer Vision", "Machine Learning", "LLM Features"],
    index: "02",
  },
  {
    title: "skillDevTitle",
    description: "skillDevDescription",
    skills: ["React", "React Native", "Angular", "Node.js", "FastAPI", "MySQL", "MongoDB"],
    index: "03",
  },
] as const;

const Tech = () => {
  const { t } = useLang();
  return (
    <>
      <Header useMotion p={t("skillsEyebrow")} h2={t("skills")} />
      <p className="mt-5 max-w-2xl text-base leading-7 text-secondary">{t("skillsIntro")}</p>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <article key={group.index} className="skill-card group">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">{group.index}</p>
                <h3 className="mt-3 text-xl font-bold tracking-tight text-white">{t(group.title)}</h3>
              </div>
              <span aria-hidden="true" className="skill-mark">
                {group.index === "01" ? "XR" : group.index === "02" ? "AI" : "DEV"}
              </span>
            </div>
            <p className="mt-4 min-h-[3.5rem] text-sm leading-6 text-secondary">
              {t(group.description)}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill} className="skill-chip">{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tech");
