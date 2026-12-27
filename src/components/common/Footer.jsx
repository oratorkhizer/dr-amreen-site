import React from "react";
import { NavLink } from "react-router-dom";
import {
  DOCTOR,
  CLINIC,
  OPD,
  BOOKING_URL,
  SOCIAL,
  BOOK,
  addressOneLine,
} from "../../data/site";
import "../../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer-container">
        <div className="site-footer-grid">
          <div className="site-footer-block">
            <span className="site-footer-name">{DOCTOR.name}</span>

            <span className="site-footer-speciality">
              {DOCTOR.qualifications}
            </span>

            <span className="site-footer-speciality">
              {DOCTOR.speciality} · {CLINIC.name}
            </span>

            <p className="site-footer-text">
              {DOCTOR.registrationCouncil} registration {DOCTOR.registration}
            </p>

            <ul className="site-footer-social">
              {SOCIAL.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${DOCTOR.name} on ${item.label}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer-block">
            <h2 className="site-footer-heading">Clinic</h2>

            <address className="site-footer-address">
              {CLINIC.addressLine1}
              <br />
              {CLINIC.addressLine2}
              <br />
              {CLINIC.city} {CLINIC.postalCode}, {CLINIC.state}
            </address>

            <a
              className="site-footer-link"
              href={CLINIC.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
            </a>
          </div>

          <div className="site-footer-block">
            <h2 className="site-footer-heading">OPD timings</h2>

            <p className="site-footer-text">
              {OPD.days}
              <br />
              {OPD.hours}
              <br />
              {OPD.closed}
            </p>

            <a className="site-footer-link" href={`tel:${CLINIC.phoneE164}`}>
              Call {CLINIC.phone}
            </a>

            <p className="site-footer-small">
              Appointments are booked online, not over the phone.
            </p>
          </div>

          <div className="site-footer-block">
            <h2 className="site-footer-heading">Pages</h2>

            <nav className="site-footer-navigation">
              <NavLink to="/about">About Dr. Amreen</NavLink>
              <NavLink to="/pediatric-care">Pediatric Care</NavLink>
              <NavLink to="/child-health">Child Health</NavLink>
              <NavLink to="/vaccination-guide#vaccine-dates">Vaccine dates</NavLink>
              <NavLink to="/vaccine-prices">Vaccine prices</NavLink>
              <NavLink to="/growth-development">Growth check</NavLink>
              <NavLink to="/new-mothers">For new mothers</NavLink>
              <NavLink to="/child-fever">Fever in a child</NavLink>
              <NavLink to="/loose-motions-in-children">Loose motions</NavLink>
              <NavLink to="/near-you">How far is the clinic?</NavLink>
              <NavLink to="/contact">Contact</NavLink>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book a visit
              </a>
              <a
                href={BOOK.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {BOOK.title}, her book
              </a>
            </nav>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p className="site-footer-small">
            © {new Date().getFullYear()} {DOCTOR.name}, {CLINIC.name}.{" "}
            {addressOneLine}.
          </p>

          <p className="site-footer-small">
            The information on this website is general guidance for parents. It
            does not replace a consultation. If your child is unwell, please see
            a doctor.
          </p>

          <p className="site-footer-small" id="cookies">
            If you say yes to the cookie question, this site uses Microsoft Clarity to understand how visitors use its
            pages, through clicks, scrolls and anonymised session replays. All
            text and form entries are masked, and no health information is
            collected. See the{" "}
            <a
              href="https://privacy.microsoft.com/privacystatement"
              target="_blank"
              rel="noopener noreferrer"
            >
              Microsoft privacy statement
            </a>{". "}
            <button type="button" data-cookie-choices style={{ background: "none", border: 0, padding: "4px 0", font: "inherit", color: "inherit", textDecoration: "underline", cursor: "pointer" }}>Change my cookie choice</button>
            .
          </p>

          <p className="site-footer-credit">
            Made with{" "}
            <span className="site-footer-heart" aria-label="love" role="img">
              ♥
            </span>{" "}
            by{" "}
            <a
              href="https://caspianstudio.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              Caspian Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
