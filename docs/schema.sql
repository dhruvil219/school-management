-- ─────────────────────────────────────────────
--  School Management — Database Setup Script
-- ─────────────────────────────────────────────

-- 1. Create database
CREATE DATABASE IF NOT EXISTS school_management
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE school_management;

-- 2. Create schools table
CREATE TABLE IF NOT EXISTS schools (
  id          INT           NOT NULL AUTO_INCREMENT,
  name        VARCHAR(255)  NOT NULL,
  address     VARCHAR(500)  NOT NULL,
  latitude    FLOAT         NOT NULL,
  longitude   FLOAT         NOT NULL,
  created_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Sample seed data (optional)
INSERT INTO schools (name, address, latitude, longitude) VALUES
  ('Delhi Public School',    'Mathura Road, New Delhi, 110025',    28.5672,  77.2100),
  ('The Doon School',        'Mall Road, Dehradun, Uttarakhand',   30.3165,  78.0322),
  ('Cathedral School',       'CST Road, Mumbai, 400098',           19.0760,  72.8777),
  ('Bishop Cotton School',   'Shimla, Himachal Pradesh, 171001',   31.1048,  77.1734),
  ('Mayo College',           'Mayo Link Road, Ajmer, 305001',      26.4499,  74.6399);
