import React from "react";
import { NavLink } from "react-router-dom";
import { ARTICLES } from "../../data/articles";
import { TOPICS, TOPIC_LINKS } from "../../data/topics";
import { DOCTOR, CLINIC, OPD, BOOKING_URL } from "../../data/site";
import "../../styles/Article.css";
import "../../styles/Topic.css";

// One worry, one page. Short answers first, then what to do, then the signs
// that need a hospital or a doctor the same day. Text: src/data/topics.js.

const nameOf = (key) =>
  TOPICS[key]?.title ||
  (key === "new-mothers" ? "For new mothers" : ARTICLES[key]?.title);

const TopicPage = ({ slug }) => {
  const topic = TOPICS[slug];
  if (!topic) return null;
  const { now } = topic.redFlags;

  return (
    <main className="article-page topic-page" id="main-content">
      <section className="article-hero">
        <div className="article-container article-hero-grid">
          <div>
            <nav className="article-breadcrumb" aria-label="Breadcrumb">
              <NavLink to="/">Home</NavLink>
              <span aria-hidden="true">›</span>
              <NavLink to="/child-health">Child Health</NavLink>
              <span aria-hidden="true">›</span>
              <span>{topic.title}</span>
            </nav>
            <span className="article-eyebrow">{topic.eyebrow}</span>
            <h1 className="article-title">
              {topic.title}{" "}
              <span className="article-title-accent">{topic.titleAccent}</span>
            </h1>
            <p className="article-intro">{topic.intro}</p>
          </div>

          <figure className="article-hero-photo">
            <img
              src={`/assets/images/guides/${topic.photo}.webp`}
              alt={topic.photoAlt}
              width="1200"
              height="800"
              fetchPriority="high"
            />
            <figcaption>Illustrative image</figcaption>
          </figure>
        </div>
      </section>

      <section className="article-body">
        <div className="article-container article-layout">
          <div className="article-content">
            <section className="topic-short" aria-labelledby="topic-short-title">
              <h2 className="article-section-heading" id="topic-short-title">
                The short answers
              </h2>
              <dl>
                {topic.short.map(([q, a]) => (
                  <div key={q}>
                    <dt>{q}</dt>
                    <dd>{a}</dd>
                  </div>
                ))}
              </dl>
              <a className="topic-jump" href="#when-to-go">
                {now ? "All the signs that need a hospital or a doctor" : "When to bring your child in"}
              </a>
            </section>

            {topic.sections.map((section) => (
              <section className="article-section" key={section.heading}>
                <h2 className="article-section-heading">{section.heading}</h2>
                {(section.paragraphs || []).map((paragraph) => (
                  <p className="article-paragraph" key={paragraph.slice(0, 40)}>
                    {paragraph}
                  </p>
                ))}
                {section.list && (
                  <ul className="article-list">
                    {section.list.map((item) => (
                      <li key={item.slice(0, 40)}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.link &&
                  (section.link.to ? (
                    <NavLink className="topic-link" to={section.link.to}>
                      {section.link.label}
                    </NavLink>
                  ) : (
                    <a
                      className="topic-link"
                      href={section.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {section.link.label}
                    </a>
                  ))}
              </section>
            ))}

            <div id="when-to-go" className="topic-anchor">
              {now && (
                <aside className="article-flags article-flags-now" role="note">
                  <h2 className="article-flags-heading">{now.title}</h2>
                  <ul className="article-flags-list">
                    {now.items.map((item) => (
                      <li key={item.slice(0, 40)}>{item}</li>
                    ))}
                  </ul>
                  <p className="article-flags-note">
                    Do not wait for an appointment. Go to the nearest hospital
                    with a children's emergency department, or call 108.{" "}
                    {CLINIC.name} does not run a paediatric emergency or an
                    inpatient ward for children.
                  </p>
                </aside>
              )}

              <aside className="article-flags" role="note">
                <h2 className="article-flags-heading">{topic.redFlags.title}</h2>
                <ul className="article-flags-list">
                  {topic.redFlags.items.map((item) => (
                    <li key={item.slice(0, 40)}>{item}</li>
                  ))}
                </ul>
                <div className="article-flags-actions">
                  <a
                    className="article-flags-book"
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book a visit
                  </a>
                  <a className="article-flags-call" href={`tel:${CLINIC.phoneE164}`}>
                    Call reception: {CLINIC.phone}
                  </a>
                </div>
              </aside>
            </div>
          </div>

          <aside className="article-aside">
            <div className="article-card">
              <h2 className="article-card-heading">See {DOCTOR.shortName}</h2>
              <dl className="article-card-list">
                <div>
                  <dt>Clinic</dt>
                  <dd>
                    {CLINIC.name}, {CLINIC.addressLine1}, {CLINIC.addressLine2},{" "}
                    {CLINIC.city} {CLINIC.postalCode}
                  </dd>
                </div>
                <div>
                  <dt>OPD</dt>
                  <dd>
                    {OPD.days}, {OPD.hours}. {OPD.closed}.
                  </dd>
                </div>
                <div>
                  <dt>Consultation</dt>
                  <dd>Rs {DOCTOR.consultationFee}</dd>
                </div>
              </dl>
              <a
                className="article-card-button"
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Book a visit</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="article-card article-card-quiet">
              <h2 className="article-card-heading">Read next</h2>
              <nav className="article-card-links" aria-label="Read next">
                {topic.related.map((key) => (
                  <NavLink key={key} to={`/${key}`}>
                    {nameOf(key)}
                  </NavLink>
                ))}
                {TOPIC_LINKS.filter(
                  (l) => l.to !== `/${slug}` && !topic.related.includes(l.to.slice(1))
                ).map((l) => (
                  <NavLink key={l.to} to={l.to}>
                    {l.label}
                  </NavLink>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </section>

      <section className="article-disclaimer">
        <div className="article-container">
          <p>
            This page is general guidance for parents. It does not replace a
            consultation, and it is not a diagnosis for your child. If you are
            worried, please bring your child in.
          </p>
          <p className="article-reviewed">
            {topic.reviewed ? "Medically reviewed by " : "Put together from the parent guides and instruction sheets medically reviewed by "}
            <NavLink to="/about">{DOCTOR.name}</NavLink>, {DOCTOR.speciality},{" "}
            {DOCTOR.qualifications}. {DOCTOR.registrationCouncil}{" "}
            {DOCTOR.registration}.
          </p>
        </div>
      </section>
    </main>
  );
};

export default TopicPage;
