import React, { useCallback, useState } from "react";
import { bookService } from "../api";
import BookingModal from "../components/BookingModal";
import ServiceCard from "../components/ServiceCard";
import { useServices } from "../context/ServicesContext";

function Services() {
  const { services, loading, error } = useServices();
  const [bookingService, setBookingService] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openBooking = useCallback((service) => {
    setBookingService(service);
    setModalOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setModalOpen(false);
    setBookingService(null);
  }, []);

  const handleBookSubmit = useCallback(async (service, date) => {
    await bookService(service.id, date);
  }, []);

  return (
    <>
      <section
        className="section section--services page-services"
        aria-labelledby="services-page-title"
      >
        <div className="section__header">
          <h1 id="services-page-title" className="section__title">
            Our services
          </h1>
          <p className="section__subtitle">
            From emergency call-outs to full installs — transparent pricing and
            vetted pros for every job.
          </p>
        </div>

        {loading && (
          <div className="state state--loading" role="status" aria-live="polite">
            <div className="spinner" aria-hidden="true" />
            <p>Loading services…</p>
          </div>
        )}

        {!loading && error && (
          <div className="state state--error" role="alert">
            <p className="state__title">We couldn&apos;t reach the server</p>
            <p className="state__text">{error}</p>
            <p className="state__hint">
              Make sure XAMPP Apache is running and the API URL in{" "}
              <code>src/config.js</code> matches your setup.
            </p>
          </div>
        )}

        {!loading && !error && services.length === 0 && (
          <div className="state state--empty" role="status">
            <p>No services available right now. Check back soon.</p>
          </div>
        )}

        {!loading && !error && services.length > 0 && (
          <div className="services-grid services-grid--page">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onBook={openBooking}
              />
            ))}
          </div>
        )}
      </section>

      <BookingModal
        service={bookingService}
        isOpen={modalOpen}
        onClose={closeBooking}
        onSubmit={handleBookSubmit}
      />
    </>
  );
}

export default Services;
