import React, { useEffect } from "react";
import "./team.css";

const people = [
  {
    "name": "Vũ Đức Thịnh",
    "role": "Product & memory governance",
    "bio": "Maps how people review a stored fact, its source, and where a correction needs to go.",
    "image": "/team-portraits/vu-duc-thinh.jpg"
  },
  {
    "name": "Tạ Ngọc Hân",
    "role": "Research & interaction design",
    "bio": "Turns the path from a disputed fact to a verified update into a review people can follow.",
    "image": "/team-portraits/ta-ngoc-han.jpg"
  }
];

export function Team({ standalone = false, showPageLink = false }) {
  const Heading = standalone ? "h1" : "h2";
  useEffect(() => {
    if (!window.location.hash.endsWith("#team")) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById("team")?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="portfolio-team team-factmend" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Ho Chi Minh City, Vietnam</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the FactMend team</Heading>
          <p>Two perspectives on making assistant memory easier to govern.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {showPageLink && <p className="portfolio-team-page-link"><a href="/team">View the Team page</a></p>}
        <p className="portfolio-team-note">Illustrative team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
