require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'song_db',
    password: process.env.DB_PASSWORD || 'password',
    port: process.env.DB_PORT || 5432,
});

// Test DB Connection
pool.connect((err, client, release) => {
    if (err) {
        console.error('Error acquiring client', err.stack);
    } else {
        console.log('Connected to PostgreSQL successfully');
    }
    if (release) release();
});

// Routes
app.get('/', (req, res) => {
    res.send('Song Suggestion API is running');
});

app.get('/api/songs', async (req, res) => {
    try {
        // Try to fetch from DB, fallback to mock data if table doesn't exist or empty
        const result = await pool.query('SELECT * FROM songs LIMIT 10');

        if (result.rows.length > 0) {
            res.json(result.rows);
        } else {
            // Mock data fallback for demonstration if DB is empty
            res.json([
                {
                    id: 1,
                    title: "Espresso",
                    artist: "Sabrina Carpenter",
                    albumArt: "https://upload.wikimedia.org/wikipedia/en/7/71/Sabrina_Carpenter_-_Espresso.png",
                    stats: { streams: "12.5M", growth: "+15%" }
                },
                {
                    id: 2,
                    title: "Million Dollar Baby",
                    artist: "Tommy Richman",
                    albumArt: "https://upload.wikimedia.org/wikipedia/en/5/5e/Tommy_Richman_-_Million_Dollar_Baby.png",
                    stats: { streams: "8.2M", growth: "+42%" }
                }
            ]);
        }
    } catch (err) {
        console.error(err);
        // Even on error, return mock data for frontend demo purposes so app doesn't break
        // In production, you'd return a real 500 error
        res.json([
            {
                id: 101,
                title: "DB Connection Failed (Mock Data)",
                artist: "System",
                albumArt: "https://placehold.co/400x400/red/white?text=Error",
                stats: { streams: "0", growth: "0%" }
            },
            {
                id: 1,
                title: "Espresso",
                artist: "Sabrina Carpenter",
                albumArt: "https://upload.wikimedia.org/wikipedia/en/7/71/Sabrina_Carpenter_-_Espresso.png",
                stats: { streams: "12.5M", growth: "+15%" }
            }
        ]);
    }
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
