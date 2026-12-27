import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { cards } from "../../constants/content";
import { useLang } from "../../i18n";
import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { Header } from "../atoms/Header";

const About = () => {
  const { t, tr } = useLang();
  return (
    <>
      <Header useMotion p={t("eyebrowAbout")} h2={t("about")} />
      <motion.p variants={fadeIn("", "", 0.1, 1)} className="text-secondary mt-4 max-w-3xl text-[17px] leading-[30px]">
        {t("aboutText")}
      </motion.p>
      <div className="mt-12 grid gap-7 md:grid-cols-3">
        {cards.map(([title, text]) => (
          <Tilt key={title} glareEnable tiltMaxAngleX={15} tiltMaxAngleY={15} className="bg-tertiary border-accent rounded-2xl border p-7">
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="text-secondary mt-3">{tr(text)}</p>
          </Tilt>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
