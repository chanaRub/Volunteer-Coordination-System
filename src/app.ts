import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import helpRequestRoutes from './routes/helpRequestRoutes';
import volunteerRoutes from './routes/volunteerRoutes';
import mysql from 'mysql2/promise';
import config from './config';

dotenv.config({ path: './.env' });

async function connectToDatabase() {
  try {
    const connection = await mysql.createConnection(config);
    console.log('Connected to the database');
    return connection;
  } catch (err) {
    console.error('Database connection failed:', err);
    process.exit(1); 
  }
}

async function startServer() {
  const connection = await connectToDatabase();

  const app = express();

  app.use(express.json());
  app.use(bodyParser.json());

  // Routes
  app.use('/api/requests', helpRequestRoutes(connection));
  app.use('/api/volunteers', volunteerRoutes(connection));

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`UserSide server running on port ${port}`);
  });
}

startServer();


