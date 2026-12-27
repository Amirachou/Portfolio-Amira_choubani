import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { notes } from "../../constants/content";
import { useLang } from "../../i18n";

const photos = Object.entries(
  import.meta.glob("../../assets/events/*.{jpg,jpeg,png,webp,JPG,PNG}", { eager: true, import: "default" })
) as [string, string][];

const Events = () => {
  const { t, tr } = useLang();
  const photoSlots = Array.from({ length: Math.max(3, photos.length) }, (_, index) => photos[index]);

  return (
    <>
      <Header useMotion p={t("events")} h2={t("eventsTitle")} />
      <p className="mt-5 max-w-3xl text-sm leading-7 text-secondary sm:text-base">{t("eventsIntro")}</p>
      <ul className="events-notes mt-8 grid gap-3 sm:grid-cols-2">
        {notes.map((note, index) => (
          <li key={note[0]} className="event-note">
            <span className="event-note-index">{String(index + 1).padStart(2, "0")}</span>
            <span>{tr(note)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {photoSlots.map((photo, index) => {
          const path = photo?.[0];
          const src = photo?.[1];
          const caption = path?.split("/").pop()?.replace(/\.\w+$/, "").replace(/[-_]/g, " ");
          const key = path ?? `event-photo-slot-${index + 1}`;

          return (
            <figure key={key} className="event-figure">
              {src && caption ? (
                <img src={src} alt={caption} loading="lazy" className="event-photo" />
              ) : (
                <div className="event-placeholder" role="img" aria-label={`${t("eventPhotoPlaceholder")} ${index + 1}`}>
                  <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" className="h-10 w-10">
                    <rect x="7" y="10" width="34" height="28" rx="5" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="18" cy="20" r="3" stroke="currentColor" strokeWidth="1.5" />
                    <path d="m10 33 10-9 7 6 5-4 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                  </svg>
                  <span>{t("eventPhotoPlaceholder")}</span>
                  <span className="event-placeholder-index">{String(index + 1).padStart(2, "0")}</span>
                </div>
              )}
              <figcaption className="event-caption">
                {caption ?? `${t("eventPhotoPlaceholder")} ${String(index + 1).padStart(2, "0")}`}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </>
  );
};

export default SectionWrapper(Events, "events");
