import React, { useEffect, useMemo, useState } from "react";
import { fetchBookings, fetchContacts, fetchServices } from "../api";
import { useAuth } from "../auth/AuthContext";

function normalizeBooking(row) {
  const id = row?.id ?? row?.booking_id ?? row?.ID ?? "";
  const serviceId = row?.service_id ?? row?.serviceId ?? row?.service ?? "";
  const date = row?.date ?? row?.booking_date ?? row?.created_at ?? row?.createdAt ?? "";
  const status = row?.status ?? row?.state ?? "";
  return { id, service_id: serviceId, date, status };
}

function normalizeContact(row) {
  return {
    id: row?.id ?? row?.contact_id ?? row?.ID ?? "",
    name: row?.name ?? "",
    email: row?.email ?? "",
    message: row?.message ?? row?.msg ?? "",
    date: row?.date ?? row?.created_at ?? row?.createdAt ?? "",
  };
}

function Admin() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("bookings");

  const [bookings, setBookings] = useState([]);
  const [messages, setMessages] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState({ bookings: true, messages: true });
  const [error, setError] = useState({ bookings: "", messages: "" });
  const updateBookingStatus = async (id, status) => {
    try {
      const res = await fetch("http://localhost/plumbing-backend/update_booking.php", {
        method: "POST", // 🔥 THIS WAS MISSING
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
  
      const data = await res.json();
  
      if (data.success) {
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status } : b))
        );
      } else {
        alert("Update failed");
      }
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const rows = await fetchBookings();
        const servicesData = await fetchServices();
        if (!alive) return;

        setBookings(Array.isArray(rows) ? rows.map(normalizeBooking) : []);
        setServices(servicesData); // 👈 ADD THIS
        setError((p) => ({ ...p, bookings: "" }));
      } catch (e) {
        if (!alive) return;
        setError((p) => ({
          ...p,
          bookings: e instanceof Error ? e.message : "Could not load bookings.",
        }));
      } finally {
        if (!alive) return;
        setLoading((p) => ({ ...p, bookings: false }));
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const rows = await fetchContacts();
        if (!alive) return;
        setMessages(Array.isArray(rows) ? rows.map(normalizeContact) : []);
        setError((p) => ({ ...p, messages: "" }));
      } catch (e) {
        if (!alive) return;
        setError((p) => ({
          ...p,
          messages: e instanceof Error ? e.message : "Could not load messages.",
        }));
      } finally {
        if (!alive) return;
        setLoading((p) => ({ ...p, messages: false }));
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const bookingsState = useMemo(() => {
    if (loading.bookings) return { kind: "loading" };
    if (error.bookings) return { kind: "error", message: error.bookings };
    if (!bookings.length) return { kind: "empty" };
    return { kind: "ready" };
  }, [loading.bookings, error.bookings, bookings.length]);

  const messagesState = useMemo(() => {
    if (loading.messages) return { kind: "loading" };
    if (error.messages) return { kind: "error", message: error.messages };
    if (!messages.length) return { kind: "empty" };
    return { kind: "ready" };
  }, [loading.messages, error.messages, messages.length]);
  
  const getServiceName = (id) => {
    const service = services.find((s) => String(s.id) === String(id));
    return service ? service.name : id;
  };
  return (
    <div className="admin-page">
      <header className="admin-header">
        <div>
          <p className="admin-header__eyebrow">Admin</p>
          <h1 className="admin-header__title">Operations dashboard</h1>
          <p className="admin-header__subtitle">
            Signed in as <strong>{user?.name || "Admin"}</strong>
          </p>
        </div>
      </header>

      <div className="admin-tabs" role="tablist" aria-label="Admin views">
        <button
          type="button"
          className={`admin-tabs__tab ${activeTab === "bookings" ? "is-active" : ""}`}
          onClick={() => setActiveTab("bookings")}
          role="tab"
          aria-selected={activeTab === "bookings"}
        >
          Bookings
        </button>
        <button
          type="button"
          className={`admin-tabs__tab ${activeTab === "messages" ? "is-active" : ""}`}
          onClick={() => setActiveTab("messages")}
          role="tab"
          aria-selected={activeTab === "messages"}
        >
          Contact messages
        </button>
      </div>

      {activeTab === "bookings" ? (
        <section className="admin-card" aria-label="Bookings">
          <div className="admin-card__head">
            <h2 className="admin-card__title">Bookings</h2>
            <p className="admin-card__meta">
              {bookingsState.kind === "ready" ? `${bookings.length} total` : ""}
            </p>
          </div>

          {bookingsState.kind === "loading" ? (
            <div className="state state--loading">
              <div className="spinner" aria-hidden="true" />
              <p>Loading bookings…</p>
            </div>
          ) : bookingsState.kind === "error" ? (
            <div className="state state--error" role="alert">
              <h3 className="state__title">Couldn’t load bookings</h3>
              <p className="state__text">{bookingsState.message}</p>
              <p className="state__hint">
                If your backend doesn’t expose <code>get_bookings.php</code>, add it
                server-side without changing existing endpoints.
              </p>
            </div>
          ) : bookingsState.kind === "empty" ? (
            <div className="state state--empty">
              <h3 className="state__title">No bookings yet</h3>
              <p className="state__hint">New bookings will appear here automatically.</p>
            </div>
          ) : (
            <div className="admin-tableWrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>id</th>
                    <th>service_id</th>
                    <th>date</th>
                    <th>status</th>
                    <th>status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b, idx) => (
                    <tr key={`${b.id || "row"}-${idx}`}>
                      <td>{String(b.id)}</td>
                      <td>{getServiceName(b.service_id)}</td>
                      <td>{String(b.date)}</td>
                      <td>
                        <span className={`admin-badge admin-badge--${String(b.status || "unknown").toLowerCase()}`}>
                          {String(b.status || "unknown")}
                        </span>
                      </td>
                      <td>
  {b.status === "pending" && (
    <div className="admin-actions">
      <button
        type="button"
        className="admin-actionBtn admin-actionBtn--approve"
        onClick={() => updateBookingStatus(b.id, "approved")}
      >
        <span className="admin-actionBtn__icon" aria-hidden="true">
          ✔
        </span>
        Approve
      </button>

      <button
        type="button"
        className="admin-actionBtn admin-actionBtn--reject"
        onClick={() => updateBookingStatus(b.id, "rejected")}
      >
        <span className="admin-actionBtn__icon" aria-hidden="true">
          ✖
        </span>
        Reject
      </button>
    </div>
  )}
</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ) : (
        <section className="admin-card" aria-label="Contact messages">
          <div className="admin-card__head">
            <h2 className="admin-card__title">Contact messages</h2>
            <p className="admin-card__meta">
              {messagesState.kind === "ready" ? `${messages.length} total` : ""}
            </p>
          </div>

          {messagesState.kind === "loading" ? (
            <div className="state state--loading">
              <div className="spinner" aria-hidden="true" />
              <p>Loading messages…</p>
            </div>
          ) : messagesState.kind === "error" ? (
            <div className="state state--error" role="alert">
              <h3 className="state__title">Couldn’t load messages</h3>
              <p className="state__text">{messagesState.message}</p>
              <p className="state__hint">
                If your backend doesn’t expose <code>get_contacts.php</code>, add it
                server-side without changing existing endpoints.
              </p>
            </div>
          ) : messagesState.kind === "empty" ? (
            <div className="state state--empty">
              <h3 className="state__title">No messages yet</h3>
              <p className="state__hint">New inquiries will show up here.</p>
            </div>
          ) : (
            <div className="admin-tableWrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>id</th>
                    <th>name</th>
                    <th>email</th>
                    <th>message</th>
                    <th>date</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.map((m, idx) => (
                    <tr key={`${m.id || "msg"}-${idx}`}>
                      <td>{String(m.id)}</td>
                      <td>{String(m.name)}</td>
                      <td>{String(m.email)}</td>
                      <td className="admin-table__message">{String(m.message)}</td>
                      <td>{String(m.date)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default Admin;

