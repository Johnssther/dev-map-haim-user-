-- ============================================================
-- EXTENSIÓN REQUERIDA
-- ============================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ============================================================
-- TABLA: users
-- ============================================================

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    email_verified_at TIMESTAMP NULL,
    password VARCHAR(255) NOT NULL,
    remember_token VARCHAR(100),
    phone_number VARCHAR(30),
    description VARCHAR(255),
    profile_image VARCHAR(255),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ============================================================
-- TABLA: devices
-- ============================================================

CREATE TABLE devices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    imei VARCHAR(50) NOT NULL UNIQUE,
    user_id UUID NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_devices_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);

CREATE INDEX idx_devices_name ON devices(name);
CREATE INDEX idx_devices_user_id ON devices(user_id);

-- ============================================================
-- TABLA: locations
-- ============================================================

CREATE TABLE locations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    device_id UUID NOT NULL,
    latitude DECIMAL(10,8) NOT NULL,
    longitude DECIMAL(11,8) NOT NULL,
    date_time TIMESTAMP NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_locations_device
        FOREIGN KEY (device_id)
        REFERENCES devices(id)
        ON DELETE CASCADE
);

CREATE INDEX idx_locations_device_id ON locations(device_id);
CREATE INDEX idx_locations_latitude ON locations(latitude);
CREATE INDEX idx_locations_longitude ON locations(longitude);
CREATE INDEX idx_locations_lat_long ON locations(latitude, longitude);
CREATE INDEX idx_locations_date_time ON locations(date_time);

-- ============================================================
-- TABLA: geofences
-- ============================================================

CREATE TABLE geofences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    device_id UUID NOT NULL,
    type VARCHAR(50) NOT NULL,
    radius DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_geofences_device
        FOREIGN KEY (device_id)
        REFERENCES devices(id)
        ON DELETE CASCADE
);

CREATE INDEX idx_geofences_device_id ON geofences(device_id);

-- ============================================================
-- TABLA: device_settings
-- ============================================================

CREATE TABLE device_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    device_id UUID NOT NULL UNIQUE,
    report_interval_seconds INT NOT NULL DEFAULT 60,
    max_speed_alert DECIMAL(10,2),
    geofence_alert BOOLEAN NOT NULL DEFAULT FALSE,
    low_battery_alert BOOLEAN NOT NULL DEFAULT FALSE,
    sleep_mode_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_device_settings_device
        FOREIGN KEY (device_id)
        REFERENCES devices(id)
        ON DELETE CASCADE
);

CREATE INDEX idx_device_settings_device_id 
    ON device_settings(device_id);
