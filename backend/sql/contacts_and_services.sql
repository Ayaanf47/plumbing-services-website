-- Run in phpMyAdmin or MySQL CLI against your plumbing database.
-- Adjust database name: USE your_database_name;

-- ---------------------------------------------------------------------------
-- A) Contacts table (for contact form submissions)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS contacts (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_contacts_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- B) Services — assumes table: services (id, name, description, price)
--    If your column names differ, rename in INSERT list.
--    If you already have rows, skip or delete test data first to avoid dupes.
-- ---------------------------------------------------------------------------
-- Example: clear old seed (optional, only if you want a fresh catalog)
-- DELETE FROM services;

INSERT INTO services (name, description, price) VALUES
('Pipe Repair', 'Fix burst pipes, joint leaks, and corrosion. Same-day assessment and durable repairs.', 499),
('Tap Installation', 'Mount and seal new taps and mixers. Includes basic hardware and leak testing.', 799),
('Drain Cleaning', 'Clear slow or blocked sinks and floor drains using safe mechanical and jet methods.', 649),
('Leak Detection', 'Locate hidden leaks with pressure tests and acoustic checks before cutting walls.', 1299),
('Water Tank Cleaning', 'Disinfect overhead and underground tanks. Sludge removal and outlet sanitization.', 1599),
('Bathroom Fitting', 'Install WC, basin, shower rails, and accessories with proper waterproofing.', 3499),
('Pipe Installation', 'New CPVC/PPR lines for renovations. Pressure-tested routing to code.', 2199),
('Geyser Repair', 'Thermostat, element, and safety valve service for storage and instant geysers.', 949),
('Sewer Line Repair', 'Camera inspection, blockage clearing, and patch repairs for main lines.', 2799),
('Kitchen Plumbing', 'Sink reroutes, dishwasher points, and garbage disposal hookups.', 1899),
('Emergency Plumbing', '24/7 rapid response for major leaks and shutoff failures. Priority dispatch.', 1999);
