import React from "react";
import { NavLink } from "react-router-dom";
import { ARTICLES } from "../../data/articles";
import { TOPIC_LINKS } from "../../data/topics";
import { DOCTOR, CLINIC, OPD, BOOKING_URL } from "../../data/site";
import "../../styles/Article.css";
import GrowthCalculator from "./GrowthCalculator";
import VaccinePlanner from "./VaccinePlanner";
import MilestoneChecker from "./MilestoneChecker";

const Article = ({ slug }) => {
  const article = ARTICLES[slug];

  if (!article) {
    return null;
  }

  return (
    <main className="article-page" id="main-content">
      <section className="article-hero">
        <div className="article-container article-hero-grid">
          <div>
          <nav className="article-breadcrumb" aria-label="Breadcrumb">
            <NavLink to="/">Home</NavLink>
            <span aria-hidden="true">›</span>
            <NavLink to="/child-health">Child Health</NavLink>
            <span aria-hidden="true">›</span>
            <span>{article.title}</span>
          </nav>

          <span className="article-eyebrow">{article.eyebrow}</span>

          <h1 className="article-title">
            {article.title}
            <span className="article-title-accent">{article.titleAccent}</span>
          </h1>

          <p className="article-intro">{article.intro}</p>

          <p className="article-byline">
            Written for parents by {DOCTOR.name}, {DOCTOR.speciality},{" "}
            {CLINIC.name}, Hyderabad.
          </p>
          </div>

          <figure className="article-hero-photo">
            <img
              src={`/assets/images/guides/${slug}.webp`}
              alt=""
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
            {article.sections.map((section, index) => (
              <React.Fragment key={section.heading}>
              <section className="article-section">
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
              </section>
              {slug === "vaccination-guide" && index === 0 && (
                <>
                  <p className="article-paragraph">
                    <NavLink to="/vaccine-prices">
                      See the price of each vaccine, by age
                    </NavLink>
                  </p>
                  <VaccinePlanner />
                </>
              )}
              </React.Fragment>
            ))}

            {slug === "growth-development" && <GrowthCalculator />}
            {slug === "growth-development" && <MilestoneChecker />}

            {article.redFlags.now && (
              <aside className="article-flags article-flags-now" role="note">
                <h2 className="article-flags-heading">
                  {article.redFlags.now.title}
                </h2>

                <ul className="article-flags-list">
                  {article.redFlags.now.items.map((item) => (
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
              <h2 className="article-flags-heading">
                {article.redFlags.title}
              </h2>

              <ul className="article-flags-list">
                {article.redFlags.items.map((item) => (
                  <li key={item.slice(0, 40)}>{item}</li>
                ))}
              </ul>

              {article.redFlags.emergency && !article.redFlags.now && (
                <p className="article-flags-note">
                  During OPD hours ({OPD.days}, {OPD.hours}) you can come to{" "}
                  {CLINIC.name}. At any other time, or if your child looks very
                  unwell, go straight to the nearest hospital with a children's
                  emergency department, or call 108. {CLINIC.name} does not run
                  a paediatric emergency or an inpatient ward for children.
                </p>
              )}

              <div className="article-flags-actions">
                <a
                  className="article-flags-book"
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a visit
                </a>
                <a
                  className="article-flags-call"
                  href={`tel:${CLINIC.phoneE164}`}
                >
                  Call for advice: {CLINIC.phone}
                </a>
              </div>
            </aside>
          </div>

          <aside className="article-aside">
            <div className="article-card">
              <h2 className="article-card-heading">See {DOCTOR.shortName}</h2>

              <dl className="article-card-list">
                <div>
                  <dt>Clinic</dt>
                  <dd>
                    {CLINIC.name}, {CLINIC.addressLine1},{" "}
                    {CLINIC.addressLine2}, {CLINIC.city} {CLINIC.postalCode}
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
              <h2 className="article-card-heading">More for parents</h2>

              <nav className="article-card-links">
                {Object.entries(ARTICLES)
                  .filter(([key]) => key !== slug)
                  .map(([key, item]) => (
                    <NavLink key={key} to={`/${key}`}>
                      {item.title}
                    </NavLink>
                  ))}
                <NavLink to="/new-mothers">For new mothers</NavLink>
              </nav>
            </div>

            <div className="article-card article-card-quiet">
              <h2 className="article-card-heading">Parents ask</h2>
              <nav className="article-card-links" aria-label="Parents ask">
                {TOPIC_LINKS.map((l) => (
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
          {/* Named reviewer, 10 Oct 2026 (house rule: every medical page names
              its reviewer). These guides were reviewed and approved by her
              before publishing; see src/data/articles.js. No date is printed
              because none was recorded. */}
          <p className="article-reviewed">
            Medically reviewed by <NavLink to="/about">{DOCTOR.name}</NavLink>,{" "}
            {DOCTOR.speciality}, {DOCTOR.qualifications}.{" "}
            {DOCTOR.registrationCouncil} {DOCTOR.registration}.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Article;
