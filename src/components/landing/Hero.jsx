import { Fragment, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";

const TITLE = "Turn anything into understanding.";

let counter = 0;
const TITLE_WORDS = TITLE.split(" ").map((word) =>
  word.split("").map((ch) => ({ ch, i: counter++ })),
);

const PHOTOS = [
  {
    src: "https://media.base44.com/images/public/6b0f286291ba3479b4caf3ee/4488b0933281b0a1d045d3a536290204_generated_image.png",
    alt: "An open book with handwritten margin notes and a stack of index cards",
  },
  {
    src: "https://media.base44.com/images/public/6b0f286291ba3479b4caf3ee/7e24b423815f3b0535f990c5ac542c94_generated_image.png",
    alt: "A student listening to an audio walkthrough in warm afternoon light",
  },
  {
    src: "https://media.base44.com/images/public/6b0f286291ba3479b4caf3ee/c2a01433e9b48f423b7ac2e5fa071dc8_generated_image.png",
    alt: "Blank index cards fanned out beside a fountain pen",
  },
];

export default function Hero() {
  const [anim, setAnim] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setAnim(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className={`ffh-section ${anim ? "ffh-anim" : ""}`} aria-label="Introduction">
      <div className="ffh-inner">
        <div className="ffh-head">
          <h1 className="ffh-title">
            {TITLE_WORDS.map((word, wi) => (
              <Fragment key={wi}>
                <span className="ffh-word">
                  {word.map(({ ch, i }) => (
                    <span key={i} className="ffh-letter" style={{ "--ffh-i": i }}>
                      {ch}
                    </span>
                  ))}
                </span>
                {wi < TITLE_WORDS.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h1>

          <p className="ffh-sub">
            Drop in your PDFs, links and notes. NoteMaster answers with citations, then builds the
            study guide, flashcards and audio walkthrough that make it stick.
          </p>

          <Link to="/register" className="ffh-btn">
            <span className="ffh-btn-label">Start a notebook</span>
            <span className="ffh-btn-divider" aria-hidden="true" />
            <span className="ffh-btn-arrow" aria-hidden="true">
              <svg viewBox="0 0 17.4 17.4" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M11.3517 1.52148L14.1053 4.6806C15.9753 6.82906 15.9753 10.3126 14.1053 12.4611L11.3517 15.6202"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeMiterlimit="10"
                  opacity="0.97"
                />
                <path
                  d="M15.5039 8.62988L1.07414 8.62988"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeMiterlimit="10"
                />
              </svg>
            </span>
          </Link>
        </div>

        <div className="ffh-gallery">
          {PHOTOS.map((photo, index) => (
            <div key={photo.src} className={`ffh-photo ffh-photo--${index + 1}`}>
              <figure className="ffh-frame">
                <Image src={photo.src} alt={photo.alt} fittingType="fill" className="h-full w-full" />
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}