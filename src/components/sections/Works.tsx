import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { fields, works } from "../../constants/content";
import { useLang } from "../../i18n";

const shots = import.meta.glob("../../assets/projects/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" }) as Record<string, string>;
const shot = (id: string) => Object.entries(shots).find(([path]) => path.split("/").pop()!.split(".")[0] === id)?.[1];

const Works = () => {
  const { t, tr } = useLang();
  const [field, setField] = useState(fields[0]);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const filteredWorks = works.filter((work) => work.field === field);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"],
  });
  const trackX = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `${-((filteredWorks.length - 1) / filteredWorks.length) * 100}%`]
  );

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const nextIndex = Math.round(progress * (filteredWorks.length - 1));
    setActiveIndex((current) => current === nextIndex ? current : nextIndex);
  });

  useEffect(() => {
    setActiveIndex(0);
  }, [field]);

  const scrollToNext = () => {
    const region = scrollRef.current;
    if (!region) return;

    const regionTop = region.getBoundingClientRect().top + window.scrollY;
    const slideHeight = region.offsetHeight / filteredWorks.length;
    const nextSlide = Math.min(activeIndex + 1, filteredWorks.length);
    window.scrollTo({ top: regionTop + slideHeight * nextSlide, behavior: "smooth" });
  };

  return (
    <>
      <Header useMotion p={t("eyebrowProj")} h2={t("projects")} />
      <div className="mt-8 flex flex-wrap gap-3">
        {fields.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setField(item)}
            aria-pressed={item === field}
            className={`project-filter ${item === field ? "project-filter-active" : ""}`}
          >
            {item}
          </button>
        ))}
      </div>

      <div
        ref={scrollRef}
        className="project-scroll-region"
        style={{ height: `${filteredWorks.length * 100}svh` }}
      >
        <div className="project-sticky-stage">
          <motion.div className="project-scroll-track" style={{ x: trackX }}>
            {filteredWorks.map((work, index) => (
              <article
                className="project-slide"
                key={work.id}
                aria-label={`${work.name}, ${index + 1} of ${filteredWorks.length}`}
                aria-hidden={!prefersReducedMotion && index !== activeIndex}
              >
                <div className="project-slide-card">
                  <div className="project-slide-artwork">
                    {shot(work.id) ? (
                      <img src={shot(work.id)} alt={work.name} loading="lazy" />
                    ) : (
                      <div aria-hidden className="project-visual">
                        <span>{work.field}</span>
                        <span className="project-visual-index">{String(index + 1).padStart(2, "0")}</span>
                      </div>
                    )}
                    <span className="project-artwork-glow" aria-hidden="true" />
                  </div>
                  <div className="project-slide-content">
                    <div className="project-slide-meta">
                      <span>
                        {String(index + 1).padStart(2, "0")}
                        <span aria-hidden="true"> / </span>
                        {String(filteredWorks.length).padStart(2, "0")}
                      </span>
                      <span className="project-slide-field">{work.field}</span>
                    </div>
                    <h3>{work.name}</h3>
                    <p className="project-slide-description">{tr(work.text)}</p>
                    <div className="project-slide-footer">
                      <p className="text-accent text-sm">{work.tags}</p>
                      {work.planned && <span className="project-status">{t("planned")}</span>}
                    </div>
                    {work.link && (
                      <a href={work.link} target="_blank" rel="noreferrer" tabIndex={index === activeIndex ? 0 : -1} className="project-slide-link">
                        {t("view")} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </motion.div>

          <div
            className="project-scroll-progress"
            role="progressbar"
            aria-label={t("projects")}
            aria-valuemin={1}
            aria-valuemax={filteredWorks.length}
            aria-valuenow={activeIndex + 1}
          >
            <span>{String(activeIndex + 1).padStart(2, "0")}</span>
            <div className="project-scroll-progress-track">
              <span style={{ width: `${((activeIndex + 1) / filteredWorks.length) * 100}%` }} />
            </div>
            <span>{String(filteredWorks.length).padStart(2, "0")}</span>
          </div>

          <button type="button" className="project-scroll-cue" onClick={scrollToNext} aria-label={activeIndex < filteredWorks.length - 1 ? t("nextProject") : t("scrollContinue")}>
            <span>{activeIndex < filteredWorks.length - 1 ? t("nextProject") : t("scrollContinue")}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path d="M12 4v15m0 0-6-6m6 6 6-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Works, "work");
