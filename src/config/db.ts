import { Pool } from "pg";
import envVars from "./env-vars";

const pool = new Pool({
  connectionString: envVars.DATABASE_URL,
});

export const createTableQuerySchema = `
          CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY, 
            name VARCHAR(50) NOT NULL, 
            email VARCHAR(75) UNIQUE NOT NULL, 
            password VARCHAR(255) NOT NULL, 
            role VARCHAR(10) NOT NULL DEFAULT 'attendee', 
            created_at TIMESTAMP DEFAULT NOW(), 
            updated_at TIMESTAMP DEFAULT NOW()
          );

          CREATE TABLE IF NOT EXISTS events (
            id SERIAL PRIMARY KEY,
            title VARCHAR(100) NOT NULL,
            description TEXT NOT NULL,
            category VARCHAR(20) NOT NULL,
            date TIMESTAMP NOT NULL,
            location VARCHAR(255) NOT NULL,
            total_seats INT NOT NULL CHECK (total_seats >= 0),
            available_seats INT NOT NULL CHECK (available_seats >= 0),
            price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
            organizer_id INT REFERENCES users(id),
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
          );

          CREATE TABLE IF NOT EXISTS bookings (
            id SERIAL PRIMARY KEY, 
            event_id INT NOT NULL REFERENCES events(id), 
            attendee_id INT NOT NULL REFERENCES users(id), 
            tickets_booked INT NOT NULL CHECK(tickets_booked > 0), 
            total_price DECIMAL(10, 2) NOT NULL, 
            status VARCHAR(15) NOT NULL DEFAULT 'confirmed', 
            created_at TIMESTAMP DEFAULT NOW(), 
            updated_at TIMESTAMP DEFAULT NOW()
          );
        `;

export default pool;
