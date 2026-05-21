-- Users table
CREATE TABLE IF NOT EXISTS users (

    id SERIAL PRIMARY KEY,

    username VARCHAR(50) UNIQUE NOT NULL,

    email VARCHAR(100) UNIQUE NOT NULL,

    password_hash VARCHAR(255) NOT NULL,

    role VARCHAR(20)
    CHECK (
        role IN (
            'client',
            'photographer',
            'admin'
        )
    ) NOT NULL,

    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP
);

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (

    id SERIAL PRIMARY KEY,

    user_id INTEGER REFERENCES users(id)
    ON DELETE CASCADE,

    bio TEXT,

    contact_info VARCHAR(255),

    location VARCHAR(100),

    rating DECIMAL(2,1)
    DEFAULT 4.5,

    reviews_count INTEGER
    DEFAULT 0,

    experience_years INTEGER
    DEFAULT 1,

    completed_projects INTEGER
    DEFAULT 0
);

-- Photography offerings
CREATE TABLE IF NOT EXISTS photography_offerings (

    id SERIAL PRIMARY KEY,

    photographer_id INTEGER REFERENCES users(id)
    ON DELETE CASCADE,

    title VARCHAR(100) NOT NULL,

    description TEXT,

    price DECIMAL(10,2) NOT NULL,

    image_url TEXT,

    rating DECIMAL(3,2)
    DEFAULT 0,

    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP
);

-- Bookings
CREATE TABLE IF NOT EXISTS bookings (

    id SERIAL PRIMARY KEY,

    client_id INTEGER REFERENCES users(id)
    ON DELETE CASCADE,

    offering_id INTEGER REFERENCES photography_offerings(id)
    ON DELETE CASCADE,

    date DATE NOT NULL,

    session VARCHAR(20)
CHECK (
    session IN (
        'morning',
        'evening',
        'full_day'
    )
),

    location VARCHAR(100) NOT NULL,

    payment_id VARCHAR(255),

    status VARCHAR(20)
    CHECK (
        status IN (
            'pending',
            'confirmed',
            'accepted',
            'rejected',
            'cancelled',
            'completed'
        )
    ) DEFAULT 'confirmed',

    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP
);

-- Reviews
CREATE TABLE IF NOT EXISTS reviews (

    id SERIAL PRIMARY KEY,

    booking_id INTEGER REFERENCES bookings(id)
    ON DELETE CASCADE,

    rating INTEGER
    CHECK (
        rating >= 1
        AND rating <= 5
    ),

    comment TEXT,

    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP
);