import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import { applicationDefault, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

import { checkDatabase, db } from './db';

initializeApp({
  credential: applicationDefault(),
});

const firebaseAuth = getAuth();
const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:4200',
  }),
);

app.use(express.json());

// Basic endpoint to test the API and database.
app.get('/api/health', async (_req, res) => {
  try {
    await checkDatabase();

    res.json({
      status: 'ok',
      database: 'connected',
    });
  } catch (error) {
    console.error('Database connection failed:', error);

    res.status(500).json({
      status: 'error',
      message: 'Database connection failed',
    });
  }
});

// Test Firebase authentication from the backend.
app.get('/api/me', async (req, res) => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith('Bearer ')) {
    res.status(401).json({
      message: 'Missing authentication token',
    });
    return;
  }

  const token = authorization.slice('Bearer '.length);

  try {
    const decodedToken = await firebaseAuth.verifyIdToken(token);

    res.json({
      uid: decodedToken.uid,
      email: decodedToken.email ?? null,
    });
  } catch {
    res.status(401).json({
      message: 'Invalid or expired authentication token',
    });
  }
});

// Temporary example endpoint to test reading MariaDB data.
app.get('/api/listings', async (_req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, title, price FROM listings ORDER BY id DESC LIMIT 50',
    );

    res.json(rows);
  } catch (error) {
    console.error('Could not fetch listings:', error);

    res.status(500).json({
      message: 'Could not fetch listings',
    });
  }
});

const port = Number(process.env.PORT ?? 3000);

async function startServer(): Promise<void> {
  await checkDatabase();

  app.listen(port, () => {
    console.log(`Backend running at http://localhost:${port}`);
  });
}

startServer().catch((error: unknown) => {
  console.error('Failed to start backend:', error);
  process.exit(1);
});