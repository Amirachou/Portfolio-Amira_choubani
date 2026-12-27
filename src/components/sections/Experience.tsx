import { motion } from "framer-motion";
import { experiences } from "../../constants/content";
import { useLang } from "../../i18n";
import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";

const Experience = () => {
  const { t, tr } = useLang();
  return (
    <>
      <Header useMotion p={t("eyebrowExp")} h2={t("experience")} />
      <div className="experience-track mt-16 sm:mt-20">
        <div className="experience-track-rail" aria-hidden="true" />
        {experiences.map((item, index) => (
          <motion.article
            key={item.company}
            initial={{ opacity: 0, y: 38, x: index % 2 ? 24 : -24 }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: index * 0.1, ease: "easeOut" }}
            className={`experience-entry ${index % 2 ? "experience-entry-right" : ""}`}
          >
            <span className="experience-node" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <div className="experience-card">
              <div className="experience-card-top">
                <span className="experience-date">{item.date}</span>
                <span className="experience-card-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3>{item.title}</h3>
              <p className="experience-company">{item.company}</p>
              <p className="experience-description">{tr(item.text)}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "experience");
