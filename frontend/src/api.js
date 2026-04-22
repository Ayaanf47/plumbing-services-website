import {
  ADD_CONTACT_URL,
  BOOK_SERVICE_URL,
  GET_BOOKINGS_URL,
  GET_CONTACTS_URL,
  GET_SERVICES_URL,
} from "./config";

export async function fetchServices() {
  const res = await fetch(GET_SERVICES_URL);
  if (!res.ok) {
    throw new Error(`Could not load services (${res.status}).`);
  }
  const data = await res.json();
  if (!Array.isArray(data)) {
    throw new Error("Unexpected response from server.");
  }
  return data;
}

/**
 * POST booking — uses form fields service_id & booking_date.
 * Match field names to your PHP $_POST keys if needed.
 */
export async function bookService(serviceId, bookingDate) {
  const body = new URLSearchParams({
    service_id: String(serviceId),
    booking_date: bookingDate,
  });

  const res = await fetch(BOOK_SERVICE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  const text = await res.text().catch(() => "");
  let payload = null;
  try {
    payload = text ? JSON.parse(text) : null;
  } catch {
    payload = text;
  }

  if (!res.ok) {
    const msg =
      typeof payload === "object" && payload !== null && payload.message
        ? String(payload.message)
        : typeof payload === "string" && payload.trim()
          ? payload.trim()
          : `Booking failed (${res.status})`;
    throw new Error(msg);
  }

  if (
    typeof payload === "object" &&
    payload !== null &&
    (payload.success === false || payload.status === "error")
  ) {
    throw new Error(
      String(payload.message || payload.error || "Booking could not be completed.")
    );
  }
}

/**
 * POST contact message as JSON { name, email, message }.
 */
export async function submitContact({ name, email, message }) {
  const res = await fetch(ADD_CONTACT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ name, email, message }),
  });

  const text = await res.text().catch(() => "");
  let payload = null;
  try {
    payload = text ? JSON.parse(text) : null;
  } catch {
    payload = text;
  }

  if (!res.ok) {
    const msg =
      typeof payload === "object" && payload !== null && payload.message
        ? String(payload.message)
        : typeof payload === "string" && payload.trim()
          ? payload.trim()
          : `Request failed (${res.status})`;
    throw new Error(msg);
  }

  if (
    typeof payload === "object" &&
    payload !== null &&
    payload.success === false
  ) {
    throw new Error(String(payload.message || "Could not send message."));
  }

  return typeof payload === "object" && payload !== null
    ? payload
    : { success: true, message: "Thank you for contacting us." };
}

async function parseJsonOrText(res) {
  const text = await res.text().catch(() => "");
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    return text;
  }
}

export async function fetchBookings() {
  const res = await fetch(GET_BOOKINGS_URL, { headers: { Accept: "application/json" } });
  const payload = await parseJsonOrText(res);
  if (!res.ok) {
    throw new Error(
      typeof payload === "string" && payload.trim()
        ? payload.trim()
        : `Could not load bookings (${res.status}).`
    );
  }
  if (!payload || !Array.isArray(payload.data)) {
    throw new Error("Unexpected bookings response from server.");
  }
  return payload.data;
}

export async function fetchContacts() {
  const res = await fetch(GET_CONTACTS_URL, { headers: { Accept: "application/json" } });
  const payload = await parseJsonOrText(res);
  if (!res.ok) {
    throw new Error(
      typeof payload === "string" && payload.trim()
        ? payload.trim()
        : `Could not load messages (${res.status}).`
    );
  }
  if (!payload || !Array.isArray(payload.data)) {
    throw new Error("Unexpected messages response from server.");
  }
  return payload.data;
}
