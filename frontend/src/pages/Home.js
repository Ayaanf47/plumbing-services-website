import React from "react";
import { Link } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import { useServices } from "../context/ServicesContext";

function Home() {
  const { services, loading, error } = useServices();
  const preview = services.slice(0, 4);

  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero__content">
          <p className="hero__eyebrow">Licensed · Insured · Same-week slots</p>
          <h1 id="hero-heading" className="hero__title">
            Plumbing that flows with your life
          </h1>
          <p className="hero__lead">
            ClearFlow delivers fast, spotless repairs and installs across your
            home. Book online in seconds — we show up on time, every time.
          </p>
          <div className="hero__actions">
            <Link to="/services" className="btn btn--primary">
              View services
            </Link>
            <Link to="/contact" className="btn btn--outline">
              Talk to us
            </Link>
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__blob" />
          <div className="hero__card">
            <span className="hero__stat">4.9</span>
            <span className="hero__stat-label">Avg. rating</span>
            <span className="hero__badge">24/7 emergency</span>
          </div>
        </div>
      </section>

      <section className="section section--preview" aria-labelledby="preview-heading">
        <div className="section__header">
          <h2 id="preview-heading" className="section__title">
            Popular services
          </h2>
          <p className="section__subtitle">
            A quick look at what we do best — full catalog on the Services page.
          </p>
        </div>

        {loading && (
          <div className="state state--loading state--compact" role="status">
            <div className="spinner" aria-hidden="true" />
            <p>Loading services…</p>
          </div>
        )}

        {!loading && error && (
          <div className="state state--error state--compact" role="alert">
            <p className="state__title">Preview unavailable</p>
            <p className="state__text">{error}</p>
          </div>
        )}

        {!loading && !error && preview.length === 0 && (
          <div className="state state--empty state--compact" role="status">
            <p>No services to preview yet.</p>
          </div>
        )}

        {!loading && !error && preview.length > 0 && (
          <>
            <div className="services-grid services-grid--preview">
              {preview.map((service) => (
                <ServiceCard key={service.id} service={service} preview />
              ))}
            </div>
            <div className="preview-cta">
              <Link to="/services" className="btn btn--primary">
                View all services
              </Link>
            </div>
          </>
        )}
      </section>
    </>
  );
}

export default Home;
