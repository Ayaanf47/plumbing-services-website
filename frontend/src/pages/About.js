import React from "react";

function About() {
  return (
    <div className="page-about">
      <section className="about-hero">
        <p className="about-hero__eyebrow">About ClearFlow</p>
        <h1 className="about-hero__title">Plumbing built on trust and timing</h1>
        <p className="about-hero__lead">
          We started ClearFlow to fix a simple problem: homeowners deserve
          reliable plumbers who communicate clearly, respect your space, and
          finish the job right the first time.
        </p>
      </section>

      <section className="about-section" aria-labelledby="about-story">
        <h2 id="about-story" className="about-section__title">
          Our story
        </h2>
        <div className="about-section__prose">
          <p>
            What began as a two-person crew has grown into a coordinated team
            serving residential and light commercial clients across the region.
            We invest in training, modern tools, and dispatch systems so you
            spend less time waiting and more time getting back to normal.
          </p>
          <p>
            Every technician is background-checked and trained on our service
            standards — from floor protection to spotless hand-offs when the
            work is done.
          </p>
        </div>
      </section>

      <section className="about-trust" aria-labelledby="about-trust-heading">
        <h2 id="about-trust-heading" className="about-section__title about-section__title--center">
          Why people choose us
        </h2>
        <ul className="about-trust__grid">
          <li className="about-trust__item">
            <span className="about-trust__icon" aria-hidden="true">
              ✓
            </span>
            <h3 className="about-trust__heading">Licensed & insured</h3>
            <p className="about-trust__text">
              Full liability coverage and up-to-date licensing for your peace of
              mind.
            </p>
          </li>
          <li className="about-trust__item">
            <span className="about-trust__icon" aria-hidden="true">
              ⏱
            </span>
            <h3 className="about-trust__heading">On-time arrivals</h3>
            <p className="about-trust__text">
              Real-time updates and narrow arrival windows — we respect your
              schedule.
            </p>
          </li>
          <li className="about-trust__item">
            <span className="about-trust__icon" aria-hidden="true">
              💬
            </span>
            <h3 className="about-trust__heading">Plain-language quotes</h3>
            <p className="about-trust__text">
              No jargon-heavy upsells — you&apos;ll know scope and price before
              we start.
            </p>
          </li>
          <li className="about-trust__item">
            <span className="about-trust__icon" aria-hidden="true">
              🛡
            </span>
            <h3 className="about-trust__heading">Workmanship focus</h3>
            <p className="about-trust__text">
              We fix root causes, not symptoms, and stand behind our installs.
            </p>
          </li>
        </ul>
      </section>
    </div>
  );
}

export default About;
