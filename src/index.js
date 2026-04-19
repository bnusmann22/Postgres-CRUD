import  express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { Pool } from 'pg';
import pool from './config/db.js'; 
import userRoutes from './routes/userRoutes.js';
import errorHandler from './middlewares/errorHandler.js';

const app = express();
const port = 3000;

dotenv.config();

//middlewares 
app.use(cors());
app.use(express.json());

//routes
app.use('/api', userRoutes);
//error handling
app.use(errorHandler);

//Create user table if not exists
import createUserTable from './data/createUserTable.js';
createUserTable();
//testing postgres connection
app.get('/test-db', async (req, res) => {
  try {
    const result = await pool.query('SELECT CURRENT_DATABASE()');
    res.send(`database name: ${result.rows[0].current_database}`);
    res.json({ message: 'Database connection successful', time: result.rows[0].current_database });
  } catch (error) {
    console.error('Database connection error:', error);
    res.status(500).json({ message: 'Database connection failed', error: error.message });
  }
});
 

//start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
}); 