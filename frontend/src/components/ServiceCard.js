import React from "react";
import { Link } from "react-router-dom";
import "./ServiceCard.css";

function iconForService(name) {
  const n = (name || "").toLowerCase();
  if (n.includes("emergency")) return "🚨";
  if (n.includes("sewer")) return "🔩";
  if (n.includes("geyser")) return "♨️";
  if (n.includes("kitchen")) return "🍳";
  if (n.includes("bathroom") && n.includes("fitting")) return "🛁";
  if (n.includes("bathroom")) return "🛁";
  if (n.includes("water tank") || (n.includes("tank") && n.includes("clean"))) return "🪣";
  if (n.includes("tank")) return "💧";
  if (n.includes("leak") && n.includes("detect")) return "🔍";
  if (n.includes("leak")) return "💧";
  if (n.includes("drain")) return "🚿";
  if (n.includes("tap") || n.includes("faucet")) return "🚰";
  if (n.includes("pipe") && n.includes("install")) return "⚙️";
  if (n.includes("pipe") && n.includes("repair")) return "🔧";
  if (n.includes("pipe")) return "🔧";
  if (n.includes("install")) return "⚙️";
  return "🔧";
}

function ServiceCard({ service, onBook, preview }) {
  const emoji = iconForService(service.name);

  return (
    <article className="service-card">
      <div className="service-card__icon" aria-hidden="true">
        {emoji}
      </div>
      <div className="service-card__body">
        <h3 className="service-card__name">{service.name}</h3>
        <p className="service-card__desc">{service.description}</p>
        <div className="service-card__footer">
          <div className="service-card__price">
            <span className="service-card__price-label">From</span>
            <span className="service-card__price-value">₹{service.price}</span>
          </div>
          {preview ? (
            <Link
              to="/services"
              className="service-card__cta service-card__cta--link"
            >
              View &amp; book
            </Link>
          ) : (
            <button
              type="button"
              className="service-card__cta"
              onClick={() => onBook(service)}
            >
              Book Now
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default ServiceCard;
