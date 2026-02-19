-- ============================================================
-- USERS (10)
-- ============================================================

INSERT INTO users (name, email, password, phone_number, description)
VALUES
('Juan Pérez', 'juan1@email.com', 'hashed_pass', '3000000001', 'Administrador'),
('Ana Gómez', 'ana2@email.com', 'hashed_pass', '3000000002', 'Operador'),
('Carlos Ruiz', 'carlos3@email.com', 'hashed_pass', '3000000003', 'Supervisor'),
('Laura Torres', 'laura4@email.com', 'hashed_pass', '3000000004', 'Cliente'),
('Miguel Castro', 'miguel5@email.com', 'hashed_pass', '3000000005', 'Cliente'),
('Sofía Ramírez', 'sofia6@email.com', 'hashed_pass', '3000000006', 'Operador'),
('David Martínez', 'david7@email.com', 'hashed_pass', '3000000007', 'Cliente'),
('Camila López', 'camila8@email.com', 'hashed_pass', '3000000008', 'Supervisor'),
('Andrés Herrera', 'andres9@email.com', 'hashed_pass', '3000000009', 'Cliente'),
('Valentina Rojas', 'valentina10@email.com', 'hashed_pass', '3000000010', 'Administrador');

-- ============================================================
-- DEVICES (10)
-- ============================================================

INSERT INTO devices (name, imei, user_id)
SELECT
    'Tracker-' || i,
    '35693803564380' || i,
    id
FROM users
CROSS JOIN generate_series(1,1) i
LIMIT 10;

-- ============================================================
-- DEVICE SETTINGS (1 por device)
-- ============================================================

INSERT INTO device_settings (
    device_id,
    report_interval_seconds,
    max_speed_alert,
    geofence_alert,
    low_battery_alert
)
SELECT
    id,
    60 + (random()*120)::int,
    80 + (random()*40),
    true,
    true
FROM devices;

-- ============================================================
-- GEOFENCES (10)
-- ============================================================

INSERT INTO geofences (name, device_id, type, radius)
SELECT
    'Geofence-' || row_number() OVER (),
    id,
    'circle',
    100 + (random()*400)
FROM devices
LIMIT 10;

-- ============================================================
-- LOCATIONS (10 registros recientes)
-- ============================================================

INSERT INTO locations (
    device_id,
    latitude,
    longitude,
    date_time
)
SELECT
    id,
    4.600000 + (random()/100),     -- Bogotá base
    -74.070000 + (random()/100),
    NOW() - (random()*interval '1 day')
FROM devices
LIMIT 10;
