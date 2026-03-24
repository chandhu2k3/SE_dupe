-- ====== SCHOOL MANAGEMENT ======
CREATE TABLE schools (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name          VARCHAR(255) NOT NULL,
    code          VARCHAR(50) UNIQUE NOT NULL,
    address       TEXT,
    contact_email VARCHAR(255),
    contact_phone VARCHAR(20),
    is_active     BOOLEAN DEFAULT TRUE,
    created_at    TIMESTAMP DEFAULT NOW(),
    updated_at    TIMESTAMP DEFAULT NOW()
);

CREATE TABLE classrooms (
    id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id  UUID NOT NULL REFERENCES schools(id),
    name       VARCHAR(100) NOT NULL,
    grade      VARCHAR(20),
    section    VARCHAR(10),
    capacity   INT,
    created_at TIMESTAMP DEFAULT NOW()
);
