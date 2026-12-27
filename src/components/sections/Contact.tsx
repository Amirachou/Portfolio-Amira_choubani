import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";

import { EarthCanvas } from "../canvas";
import { SectionWrapper } from "../../hoc";
import { slideIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { useLang } from "../../i18n";
import { Header } from "../atoms/Header";

type ContactForm = { name: string; email: string; message: string };
const INITIAL_STATE: ContactForm = { name: "", email: "", message: "" };
const fieldNames: (keyof ContactForm)[] = ["name", "email", "message"];

const Contact = () => {
  const { t } = useLang();
  const [form, setForm] = useState<ContactForm>(INITIAL_STATE);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
    setStatus("idle");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${config.html.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, _subject: `Portfolio: message from ${form.name}` }),
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== "true") {
        throw new Error(result.message || "The contact form request failed.");
      }
      setStatus("success");
      setForm({ ...INITIAL_STATE });
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-6 overflow-hidden lg:grid-cols-[0.8fr_1.2fr]">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="contact-intro-card flex flex-col justify-between rounded-2xl p-7 sm:p-9"
      >
        <div>
          <Header useMotion={false} p={config.html.fullName} h2={t("contact")} />
          <p className="mt-5 max-w-sm text-sm leading-7 text-secondary sm:text-base">{t("contactIntro")}</p>
        </div>
        <div className="mt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">{t("contactDirect")}</p>
          <a
            href={`mailto:${config.html.email}`}
            className="mt-2 inline-flex max-w-full items-center gap-2 break-all text-base font-semibold text-accent transition hover:text-white sm:text-lg"
          >
            {config.html.email}
            <span aria-hidden="true">↗</span>
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="social-link" href="https://github.com/Amirachou" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a className="social-link" href="https://www.linkedin.com/in/amira-choubani-66b20b233/fr/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="earth-showcase" aria-label={t("contactGlobe")} role="img">
          <EarthCanvas />
        </div>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="contact-form-card rounded-2xl p-7 sm:p-9"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {fieldNames.map((field) => (
            <label key={field} className="flex flex-col gap-2">
              <span className="text-sm font-medium text-slate-200">{t(field)}</span>
              {field === "message" ? (
                <textarea
                  required
                  name={field}
                  value={form[field]}
                  onChange={handleChange}
                  rows={5}
                  className="contact-input resize-y"
                  placeholder={config.contact.form[field].placeholder}
                  autoComplete="off"
                />
              ) : (
                <input
                  required
                  type={field === "email" ? "email" : "text"}
                  name={field}
                  value={form[field]}
                  onChange={handleChange}
                  className="contact-input"
                  placeholder={config.contact.form[field].placeholder}
                  autoComplete={field === "name" ? "name" : "email"}
                />
              )}
            </label>
          ))}
          {status === "success" && (
            <p role="status" className="text-sm text-accent">{t("ok")}</p>
          )}
          {status === "error" && (
            <p role="alert" className="text-sm leading-6 text-amber-200">
              {t("fail")}{" "}
              <a className="font-semibold underline underline-offset-4" href={`mailto:${config.html.email}`}>
                {config.html.email}
              </a>
            </p>
          )}
          <button type="submit" disabled={loading} className="button-primary mt-1 w-fit disabled:cursor-wait disabled:opacity-60">
            {loading ? t("sending") : t("send")}
            {!loading && <span aria-hidden="true">↗</span>}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
