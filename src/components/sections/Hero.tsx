import { motion } from "framer-motion";
import { useLang } from "../../i18n";
import { ComputersCanvas } from "../canvas";

const Hero = () => {
  const { t } = useLang();
  return (
    <section className={`relative mx-auto grid min-h-[min(900px,100svh)] w-full max-w-7xl items-center gap-14 px-6 pb-20 pt-32 sm:px-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10`}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10"
      >
        <p className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-accent sm:text-sm">
          <span className="h-px w-8 bg-accent" />
          {t("heroKicker")}
        </p>
        <h1 className="hero-title max-w-3xl">
          Amira<br />
          <span className="text-gradient">Choubani</span>
        </h1>
        <p className="mt-7 max-w-2xl text-lg font-semibold leading-8 text-slate-100 sm:text-xl">
          {t("role")}
        </p>
        <p className="mt-3 max-w-xl text-sm leading-7 text-secondary sm:text-base">
          {t("intro")}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#work" className="button-primary">{t("heroProjects")}</a>
          <a href="#contact" className="button-secondary">{t("heroContact")}</a>
        </div>
        <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
          <span>Unity</span>
          <span aria-hidden="true" className="text-accent">/</span>
          <span>XR &amp; Game Development</span>
          <span aria-hidden="true" className="text-accent">/</span>
          <span>Applied AI</span>
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 28 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
        className="hero-model relative mx-auto w-full max-w-xl lg:ml-auto"
        role="group"
        aria-label={t("heroModelLabel")}
      >
        <ComputersCanvas />
      </motion.div>
    </section>
  );
};

export default Hero;
