CREATE TABLE sectors (
    id SERIAL PRIMARY KEY,
    sector_name TEXT,
    monthly_return FLOAT
);

INSERT INTO sectors (sector_name, monthly_return)
VALUES
('Technology', 0.12),
('Energy', 0.08),
('Healthcare', 0.05);