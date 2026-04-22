import React, { useState } from "react";
import { submitContact } from "../api";

const initialForm = { name: "", email: "", message: "" };

function isValidEmail(value) {
  const v = value.trim();
  if (!v) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError(null);
    setSent(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSent(false);
    setSuccessMessage("");

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setError("Please fill in name, email, and message.");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const data = await submitContact({ name, email, message });
      setForm(initialForm);
      setSent(true);
      setSuccessMessage(
        typeof data?.message === "string" && data.message
          ? data.message
          : "Thanks — we received your message."
      );
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-contact">
      <section className="contact-page__intro">
        <h1 className="contact-page__title">Contact us</h1>
        <p className="contact-page__lead">
          Have a question or a custom job? Send a message — our team reads every
          inquiry and responds as soon as possible.
        </p>
      </section>

      <div className="contact-page__layout">
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="contact-form__field">
            <label className="contact-form__label" htmlFor="contact-name">
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              className="contact-form__input"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
              autoComplete="name"
            />
          </div>
          <div className="contact-form__field">
            <label className="contact-form__label" htmlFor="contact-email">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              className="contact-form__input"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </div>
          <div className="contact-form__field">
            <label className="contact-form__label" htmlFor="contact-message">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              className="contact-form__textarea"
              placeholder="How can we help?"
              rows={5}
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>
          <button
            type="submit"
            className="contact-form__submit"
            disabled={submitting}
          >
            {submitting ? "Sending…" : "Send message"}
          </button>
          {error && (
            <p className="state__text" role="alert" style={{ marginTop: "1rem" }}>
              {error}
            </p>
          )}
          {sent && !error && (
            <p className="contact-form__success" role="status">
              {successMessage}
            </p>
          )}
        </form>

        <aside className="contact-aside" aria-label="Other ways to reach us">
          <div className="contact-aside__card">
            <h2 className="contact-aside__title">Direct line</h2>
            <p className="contact-aside__text">
              For urgent leaks or same-day slots, call dispatch — we&apos;re on
              the line 24/7 for emergencies.
            </p>
            <a className="contact-aside__link" href="tel:+911800000000">
              1800-000-0000
            </a>
          </div>
          <div className="contact-aside__card">
            <h2 className="contact-aside__title">Email</h2>
            <a className="contact-aside__link" href="mailto:hello@clearflow.example">
              hello@clearflow.example
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Contact;
