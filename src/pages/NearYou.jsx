import React from "react";
import { NavLink } from "react-router-dom";
import { AREAS, AREAS_CHECKED } from "../data/areas";
import { TOPIC_LINKS } from "../data/topics";
import { DOCTOR, CLINIC, OPD, BOOKING_URL } from "../data/site";
import "../styles/Article.css";
import "../styles/Topic.css";

// Distances: src/data/areas.js. Nothing is said about parking or bus stops,
// because neither has been checked.

const directionsFrom = (area) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    `${area}, Hyderabad`
  )}&destination=${encodeURIComponent(
    "Caspian Healthcare, Vijaynagar Colony, Hyderabad 500057"
  )}`;

const NearYou = () => (
  <main className="article-page topic-page" id="main-content">
    <section className="article-hero">
      <div className="article-container article-hero-grid">
        <div>
          <nav className="article-breadcrumb" aria-label="Breadcrumb">
            <NavLink to="/">Home</NavLink>
            <span aria-hidden="true">›</span>
            <span>Pediatrician near you</span>
          </nav>
          <span className="article-eyebrow">Evening OPD, {OPD.days}</span>
          <h1 className="article-title">
            A pediatrician{" "}
            <span className="article-title-accent">close to home.</span>
          </h1>
          <p className="article-intro">
            {DOCTOR.name} sees children at {CLINIC.name}, opposite the post
            office in {CLINIC.addressLine2}. The OPD runs from 3 pm to 9 pm,
            so you can come after school or work.
          </p>
        </div>
        <figure className="article-hero-photo">
          <img
            src="/assets/images/clinic/dr-amreen-portrait.jpg"
            alt="Dr. Amreen at her desk at Caspian Healthcare"
            width="900"
            height="713"
            fetchPriority="high"
          />
        </figure>
      </div>
    </section>

    <section className="article-body">
      <div className="article-container article-layout">
        <div className="article-content">
          <section className="article-section">
            <h2 className="article-section-heading">How far is the clinic?</h2>
            <table className="near-table">
              <thead>
                <tr>
                  <th scope="col">From</th>
                  <th scope="col">By road</th>
                  <th scope="col">Evening drive, min</th>
                  <th scope="col">Route</th>
                </tr>
              </thead>
              <tbody>
                {AREAS.map((a) => (
                  <tr key={a.slug}>
                    <th scope="row">{a.name}</th>
                    <td>{a.distance}</td>
                    <td>{a.evening}</td>
                    <td>
                      <a
                        href={directionsFrom(a.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Directions from ${a.name}`}
                      >
                        Directions
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="near-note">
              From Google Maps, checked on {AREAS_CHECKED}. The evening drive is
              the usual range at 6:30 pm on a weekday.
            </p>
          </section>

          <section className="article-section">
            <h2 className="article-section-heading">When to come</h2>
            <p className="article-paragraph">
              {OPD.days}, 3 pm to 9 pm. {OPD.closed}. The consultation is Rs{" "}
              {DOCTOR.consultationFee}. Book online, pick a slot and walk in at
              your time. If your child is unwell during OPD hours, do not wait
              for a slot: come in, or call reception on {CLINIC.phone}.
            </p>
            <p className="article-paragraph">
              Please bring your child's vaccination card, any earlier
              prescriptions or reports, and a list of the medicines your child
              is taking now.
            </p>
          </section>

          <section className="article-section">
            <h2 className="article-section-heading">In an emergency</h2>
            <p className="article-paragraph">
              Go to the nearest hospital with a children's emergency department,
              or call 108. {CLINIC.name} does not run a paediatric emergency or
              an inpatient ward for children.
            </p>
          </section>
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
                <dt>Qualifications</dt>
                <dd>{DOCTOR.qualifications}</dd>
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
  </main>
);

export default NearYou;
