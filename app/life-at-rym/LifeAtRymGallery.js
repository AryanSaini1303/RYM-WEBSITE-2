import Image from "next/image";
import ScrollReveal from "../components/ScrollReveal";

const photos = [
  {
    file: "ficci-bharat-innovation.webp",
    width: 1920,
    height: 1281,
    layout: "full",
    caption: "FICCI Bharat Innovation Summit 2026",
    alt: "Summit attendees pose together in front of the blue FICCI backdrop.",
  },
  {
    file: "office-celebration.webp",
    width: 1440,
    height: 1920,
    layout: "half",
    caption: "Celebrating together at the RYM office",
    alt: "The team gathers in festive attire beneath paper lanterns and string lights.",
  },
  {
    file: "ism-india-guests.webp",
    width: 1440,
    height: 1920,
    layout: "half",
    caption: "Meeting fellow delegates at ISM-India",
    alt: "Three RYM team members in black polos pose with two guests on the red carpet.",
  },
  {
    file: "ism-india-team.webp",
    width: 1920,
    height: 1440,
    caption: "The team at ISM-India 2026",
    alt: "Six people pose together beside the illuminated ISM-India Conference and Awards sign.",
  },
  {
    file: "ism-india-presentation.webp",
    width: 1920,
    height: 1440,
    caption: "Presenting at the ISM-India conference",
    alt: "A speaker stands on stage beside a slide about turning business data into intelligence.",
  },
  {
    file: "ism-india-recognition.webp",
    width: 1920,
    height: 1440,
    caption: "Onstage recognition at ISM-India",
    alt: "Two people hold a plaque on the conference stage while a photographer takes their picture.",
  },
  {
    file: "divyadrishti-showcase.webp",
    width: 1440,
    height: 1920,
    caption: "The DivyaDrishti product showcase",
    alt: "A laptop and product display are set up in front of a RYM Grenergy exhibition banner.",
  },
  {
    file: "conference-red-carpet.webp",
    width: 1440,
    height: 1920,
    caption: "On the red carpet",
    alt: "Five people pose in front of a conference sponsor wall.",
  },
  {
    file: "conference-conversation.webp",
    width: 1440,
    height: 1920,
    caption: "Conversations between sessions",
    alt: "Four people talk around a table at the event venue.",
  },
];

const layouts = {
  full: { span: "sm:col-span-6", sizes: "(min-width: 1280px) 1216px, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)" },
  half: { span: "sm:col-span-3", sizes: "(min-width: 1280px) 596px, (min-width: 640px) calc(50vw - 44px), calc(100vw - 40px)" },
  third: { span: "sm:col-span-2", sizes: "(min-width: 1280px) 390px, (min-width: 640px) 32vw, calc(100vw - 40px)" },
};

export default function LifeAtRymGallery() {
  return (
    <section
      id="photos"
      aria-labelledby="life-gallery-heading"
      className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-[76rem]">
        <ScrollReveal>
          <h2 id="life-gallery-heading" className="font-heading text-4xl leading-tight font-bold sm:text-5xl">
            Life at RYM in photos
          </h2>
        </ScrollReveal>

        <ul className="mt-8 grid gap-6 sm:grid-cols-6">
          {photos.map(({ file, width, height, caption, alt, layout = "third" }, index) => (
            <ScrollReveal
              as="li"
              key={file}
              className={layouts[layout].span}
              delay={(index % 3) * 0.06}
            >
              <figure>
                <Image
                  src={`/life-at-rym/${file}`}
                  width={width}
                  height={height}
                  sizes={layouts[layout].sizes}
                  alt={alt}
                  className="block h-auto w-full rounded-xl bg-slate-100"
                />
                <figcaption className="mt-3 text-sm leading-6 font-semibold text-slate-700">
                  {caption}
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
