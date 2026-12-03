"use client";

import { useState, type KeyboardEvent } from "react";
import ResponsiveImage, { type ImageName } from "./responsive-image";

const experiences: Array<{
  id: "sun-up" | "sun-down";
  label: string;
  title: string;
  copy: string;
  image: ImageName;
  alt: string;
}> = [
  {
    id: "sun-up",
    label: "Sun-up",
    title: "Breakfast, included.",
    copy: "À la carte breakfast is included in your room rate. Expect fresh flavours, good coffee and a lively café atmosphere.",
    image: "restaurant-service",
    alt: "Guests enjoying breakfast and coffee in the Rascals restaurant",
  },
  {
    id: "sun-down",
    label: "Sun-down",
    title: "Dinner, slowed down.",
    copy: "The restaurant turns intimate after dark, with fresh local flavours and cocktails served in a cozy setting.",
    image: "dining-evening",
    alt: "Low-light evening drinks at the Rascals restaurant bar",
  },
];

export default function DiningTabs() {
  const [active, setActive] = useState(0);
  const experience = experiences[active];

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next = event.key === "ArrowRight"
      ? (index + 1) % experiences.length
      : (index - 1 + experiences.length) % experiences.length;
    setActive(next);
    document.getElementById(`dining-tab-${experiences[next].id}`)?.focus();
  }

  return (
    <div className="dining-experience">
      <div className="dining-copy">
        <div className="tab-list" role="tablist" aria-label="Dining time of day">
          {experiences.map((item, index) => (
            <button
              id={`dining-tab-${item.id}`}
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-controls={`dining-panel-${item.id}`}
              tabIndex={active === index ? 0 : -1}
              className={active === index ? "tab active" : "tab"}
              onClick={() => setActive(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          className="dining-panel"
          key={experience.id}
          id={`dining-panel-${experience.id}`}
          role="tabpanel"
          aria-labelledby={`dining-tab-${experience.id}`}
        >
          <h3>{experience.title}</h3>
          <p>{experience.copy}</p>
        </div>

        <div className="dining-details">
          <p>Open daily</p>
          <p>7:30am–10:30pm</p>
          <p>Adults only</p>
        </div>

        <div className="button-row">
          <a className="button" href="https://www.rascalsresto.com/" target="_blank" rel="noreferrer">
            View the menu
          </a>
        </div>
      </div>

      <div className="dining-media" key={experience.image}>
        <ResponsiveImage
          name={experience.image}
          alt={experience.alt}
          sizes="(max-width: 1023px) 100vw, 65vw"
          mobileName={experience.id === "sun-up" ? "restaurant-service-mobile" : undefined}
          objectPosition="center"
        />
      </div>
    </div>
  );
}
