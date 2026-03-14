import pool from './db.js';
import express from 'express';

const app = express();
app.use(express.json());

app.post('/movies', async (req, res) => {
    const { title, genre, release_year, rating } = req.body;

    try {
        const result = await pool.query(
            `INSERT INTO movies (title, genre, release_year, rating)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [title, genre, release_year, rating]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/movies', async (req, res) => {
    const result = await pool.query('SELECT * FROM movies');
    res.json(result.rows);
});

app.put('/movies/:id', async (req, res) => {
    const { id } = req.params;
    const {rating} = req.body;

    const result = await pool.query(
        `UPDATE movies
         SET rating = $1
         WHERE id = $2
         RETURNING *`,
        [rating, id]
    );

    if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Movie not found' });
    }

    res.json(result.rows[0]);
});

app.delete('/movies/:id',async(req, res) => {
    const {id} = req.params;

    const result = await pool.query(
        `DELETE FROM movies
         WHERE id = $1
         RETURNING *`,
        [id]
    );

    if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Movie not found' });
    }

    res.json({ message: 'Movie deleted successfully' });    
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
