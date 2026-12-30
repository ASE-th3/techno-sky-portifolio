"use client";

import { Fragment, useRef } from "react";
import { animateWhenNear, gsap, useGSAP } from "@/lib/gsap";

/** Splits by word, never by letter: Arabic letters must stay joined. */
export function Words({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="word">
        <span className="word-inner">{word}</span>
      </span>
    </Fragment>
  ));
}

/** Text whose words rise into place when scrolled into view. */
export function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    return animateWhenNear(el, () => {
      gsap.from(el.querySelectorAll(".word-inner"), {
        yPercent: 130,
        duration: 0.9,
        stagger: 0.05,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });
  }, []);

  return (
    <span ref={ref}>
      <Words text={text} />
    </span>
  );
}
