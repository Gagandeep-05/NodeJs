import pool from './db.js';

const createmovie = async (title, genre, release_year, rating) => {
    try {
        const res = await pool.query(
            `INSERT INTO movies (title, genre, release_year, rating)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [title, genre, release_year, rating]
        );
        console.log("Movie inserted:");
        console.log(res.rows[0]);
    } catch (err) {
        console.error("Insert error:", err.message);
    }
};

const updatemovie = async (id, title) => {
    try {
        const res = await pool.query(
            `UPDATE movies SET title = $1
             WHERE id = $2
             RETURNING *`,
            [title, id]
        );
        console.log("Movie updated:");
        console.log(res.rows[0]);
    } catch (err) {
        console.error("Update error:", err.message);
    }
};

const getmovies = async () => {
    try {
        const res = await pool.query(`SELECT * FROM movies`);
        console.log("Movies retrieved:");
        console.log(res.rows);
    } catch (err) {
        console.error("Retrieval error:", err.message);
    }
};


const deletemovie = async (id) => {
    try {
        const res = await pool.query(
            `DELETE FROM movies WHERE id = $1 RETURNING *`,
            [id]
        );
        console.log("Movie deleted:");
        console.log(res.rows[0]);
    } catch (err) {
        console.error("Delete error:", err.message);
    }
};

async function main() {
    await createmovie("Joker", "Drama", 2019, 8.5);
    await updatemovie(3, "Inception Updated");
    await getmovies();
    await deletemovie(7);
    pool.end();
}

main();
