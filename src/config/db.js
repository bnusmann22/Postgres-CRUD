import pkg from 'pg';

const { Pool } = pkg;

const pool = new Pool({
    user: process.env.PGUSER,
    host: process.env.PGHOST,
    database: process.env.DB_NAME,
    password: process.env.PGPASSWORD,
    port: Number(process.env.PGPORT),
});

pool.on('connect', () => {
    console.log('Connected to the database');
});

export default pool;