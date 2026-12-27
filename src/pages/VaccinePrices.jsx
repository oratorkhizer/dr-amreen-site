import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  BRANDS,
  GROUPS,
  GIVING_FEES,
  isFresh,
  PHARMACY,
  PRICE_QUESTIONS,
} from "../data/vaccinePrices";
import SNAPSHOT from "../data/vaccinePrices.snapshot.json";
import { DOCTOR, CLINIC, OPD, BOOKING_URL } from "../data/site";
import "../styles/Article.css";
import "../styles/Topic.css";
import "../styles/VaccinePrices.css";

// Ages, brands and wording: src/data/vaccinePrices.js. Prices: Caspian
// Pharmacy's stock system, through /api/vaccine-prices. The static page carries
// the last saved prices, so it reads correctly even without JavaScript.

const rupees = (n) =>
  `₹${n.toLocaleString("en-IN", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;

const dateOf = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

const VaccinePrices = () => {
  const [prices, setPrices] = useState(SNAPSHOT);

  useEffect(() => {
    let on = true;
    fetch("/api/vaccine-prices")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!on || !d?.items) return;
        // A brand the live list did not return keeps its saved price and date;
        // one not read for 30 days is dropped and the page says "Ask us".
        const now = Date.now();
        setPrices(
          Object.fromEntries(
            Object.entries({ ...SNAPSHOT, ...d.items }).filter(([, p]) => isFresh(p, now))
          )
        );
      })
      .catch(() => {});
    return () => {
      on = false;
    };
  }, []);

  const newest = Object.values(prices).map((p) => p.on).sort().pop();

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
              <span>Vaccine prices</span>
            </nav>
            <span className="article-eyebrow">Price per dose</span>
            <h1 className="article-title">
              Vaccine prices{" "}
              <span className="article-title-accent">by your child's age.</span>
            </h1>
            <p className="article-intro">
              Find your child's age to see which vaccines are due and the MRP of
              each brand at {CLINIC.name}, {CLINIC.addressLine2}.
            </p>
          </div>
          <figure className="article-hero-photo">
            <img
              src="/assets/images/guides/vaccination-guide.webp"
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
            <nav className="vp-ages" aria-label="Go to your child's age">
              {GROUPS.map((g) => (
                <a key={g.id} href={`#${g.id}`}>
                  {g.age}
                </a>
              ))}
            </nav>
            <p className="near-note">
              Prices and stock from Caspian Pharmacy, as of{" "}
              {dateOf(newest)}. The MRP printed on the pack is final.
            </p>

            {GROUPS.map((g) => (
              <section className="vp-group" id={g.id} key={g.id} aria-labelledby={`${g.id}-h`}>
                <h2 className="article-section-heading" id={`${g.id}-h`}>
                  {g.age}
                </h2>
                {g.lead && <p className="article-paragraph">{g.lead}</p>}
                {g.rows.map(([vaccine, brands, note]) => (
                  <div className="vp-row" key={vaccine}>
                    <div>
                      <h3>{vaccine}</h3>
                      {note && <p>{note}</p>}
                    </div>
                    <ul>
                      {brands.length === 0 && <li className="vp-ask">Ask us for the price</li>}
                      {brands.map((k) => {
                        const p = prices[k];
                        return (
                          <li key={k}>
                            <span className="vp-brand">
                              {BRANDS[k].name}
                              <small>{BRANDS[k].maker}</small>
                            </span>
                            <span className="vp-price">
                              {p ? rupees(p.mrp) : "Ask us"}
                              {p && !p.stock && <small>Order ahead</small>}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </section>
            ))}

            <section className="article-section vp-fees">
              <h2 className="article-section-heading">The fee for giving it</h2>
              <table className="near-table">
                <tbody>
                  {GIVING_FEES.map(([label, fee]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td>{rupees(fee)}</td>
                    </tr>
                  ))}
                  <tr>
                    <th scope="row">Consultation with {DOCTOR.name}</th>
                    <td>{rupees(DOCTOR.consultationFee)}</td>
                  </tr>
                </tbody>
              </table>
            </section>

            <section className="topic-short" aria-labelledby="vp-q">
              <h2 className="article-section-heading" id="vp-q">
                Parents ask
              </h2>
              <dl>
                {PRICE_QUESTIONS.map(({ q, a }) => (
                  <div key={q}>
                    <dt>{q}</dt>
                    <dd>{a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <aside className="article-aside">
            <div className="article-card">
              <h2 className="article-card-heading">Come for a vaccine</h2>
              <dl className="article-card-list">
                <div>
                  <dt>OPD</dt>
                  <dd>
                    {OPD.days}, {OPD.hours}. {OPD.closed}.
                  </dd>
                </div>
                <div>
                  <dt>Bring</dt>
                  <dd>Your child's vaccination card</dd>
                </div>
                <div>
                  <dt>Check stock first</dt>
                  <dd>
                    <a href={`tel:${PHARMACY.phoneE164}`}>
                      Caspian Pharmacy, {PHARMACY.phone}
                    </a>
                  </dd>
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
                <NavLink to="/vaccination-guide#vaccine-dates">Your child's vaccine dates</NavLink>
                <NavLink to="/after-vaccination">After your child's vaccine</NavLink>
                <NavLink to="/vaccination-guide">Vaccination guide</NavLink>
              </nav>
            </div>
          </aside>
        </div>
      </section>

      <section className="article-disclaimer">
        <div className="article-container">
          <p>
            Ages follow the Indian Academy of Pediatrics (IAP) 2023 schedule, as
            in our <NavLink to="/vaccination-guide">vaccination guide</NavLink>.
            Your child's exact plan is confirmed at the clinic.
          </p>
        </div>
      </section>
    </main>
  );
};

export default VaccinePrices;
