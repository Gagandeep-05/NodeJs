import pg from 'pg';

const { Pool } = pg;

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'moviedatabase',
    password: '123',
    port: 5432
});

export default pool;

 