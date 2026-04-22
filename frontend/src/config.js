/**
 * API URLs for XAMPP PHP backend.
 *
 * PORTS:
 * - React (npm start): http://localhost:3000  ← open the site HERE
 * - Apache/PHP: usually http://localhost (port 80) or http://localhost:8080
 *
 * Development: empty API_BASE + "proxy" in package.json → browser calls
 *   http://localhost:3000/plumbing-backend/... and CRA forwards to Apache.
 * If Apache is NOT on port 80, create .env.development with:
 *   REACT_APP_API_BASE=http://localhost:8080/plumbing-backend
 * (no proxy needed when this is set; ensure PHP CORS allows :3000 if needed)
 */
const envBase = (process.env.REACT_APP_API_BASE || "").replace(/\/$/, "");
const isDev = process.env.NODE_ENV === "development";

export const API_BASE =
  envBase || (isDev ? "" : "http://localhost/plumbing-backend");

function apiFile(filename) {
  if (!API_BASE) {
    return `/plumbing-backend/${filename}`;
  }
  return `${API_BASE}/${filename}`;
}

export const GET_SERVICES_URL = apiFile("get_services.php");

/** Booking — add_booking.php */
export const BOOK_SERVICE_URL = apiFile("add_booking.php");

/** Contact form JSON POST */
export const ADD_CONTACT_URL = apiFile("add_contact.php");

/** Admin data (read-only) */
export const GET_BOOKINGS_URL = apiFile("get_bookings.php");
export const GET_CONTACTS_URL = apiFile("get_contacts.php");
