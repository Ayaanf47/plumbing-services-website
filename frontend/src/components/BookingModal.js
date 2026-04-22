import React, { useEffect, useState } from "react";
import "./BookingModal.css";

function todayISODate() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function BookingModal({ service, isOpen, onClose, onSubmit }) {
  const [date, setDate] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen && service) {
      setDate("");
      setError(null);
      setSuccess(false);
      setSubmitting(false);
    }
  }, [isOpen, service]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen || !service) return null;

  const minDate = todayISODate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!date) {
      setError("Please choose a preferred date.");
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit(service, date);
      setSuccess(true);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const overlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="modal-overlay"
      role="presentation"
      onMouseDown={overlayClick}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
      >
        <button
          type="button"
          className="modal__close"
          aria-label="Close"
          onClick={onClose}
        >
          ×
        </button>

        {!success ? (
          <>
            <h2 id="booking-modal-title" className="modal__title">
              Book service
            </h2>
            <p className="modal__service-name">{service.name}</p>
            <p className="modal__price-line">
              Estimated from <strong>₹{service.price}</strong>
            </p>

            <form className="modal__form" onSubmit={handleSubmit}>
              <label className="modal__label" htmlFor="booking-date">
                Preferred date
              </label>
              <input
                id="booking-date"
                type="date"
                className="modal__input"
                min={minDate}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />

              {error && (
                <p className="modal__message modal__message--error" role="alert">
                  {error}
                </p>
              )}

              <div className="modal__actions">
                <button
                  type="button"
                  className="modal__btn modal__btn--ghost"
                  onClick={onClose}
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="modal__btn modal__btn--primary"
                  disabled={submitting}
                >
                  {submitting ? "Confirming…" : "Confirm booking"}
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="modal__success">
            <div className="modal__success-icon" aria-hidden="true">
              ✓
            </div>
            <h2 className="modal__title">You&apos;re on the list</h2>
            <p className="modal__success-text">
              We received your request for <strong>{service.name}</strong> on{" "}
              <strong>{date}</strong>. Our team will reach out shortly to confirm
              the visit.
            </p>
            <button
              type="button"
              className="modal__btn modal__btn--primary modal__btn--block"
              onClick={onClose}
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookingModal;
