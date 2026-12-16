CREATE TABLE carpark_static (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    location JSONB NOT NULL,
    capacity INT NOT NULL
);

CREATE TABLE carpark_dynamic (
    id VARCHAR(255) PRIMARY KEY,
    carpark_id VARCHAR(255) NOT NULL,
    occupied_spaces INT NOT NULL,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(50) NOT NULL CHECK (status IN ('OPEN', 'CLOSED')),
    FOREIGN KEY (carpark_id) REFERENCES carpark_static(id)
);

CREATE TABLE votings (
    id VARCHAR(255) PRIMARY KEY,
    carpark_id VARCHAR(255) NOT NULL,
    vote DECIMAL(3, 2) NOT NULL CHECK (vote >= 0.00 AND vote <= 1.00),
    FOREIGN KEY (carpark_id) REFERENCES carpark_static(id)
);