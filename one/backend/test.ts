import 'dotenv/config';
import { checkDatabase, db } from './db';

async function main(): Promise<void> {
  try {
    await checkDatabase();

    const [rows] = await db.query(
      'SELECT id, title, price FROM listings ORDER BY id DESC LIMIT 50',
    );

    console.log('MariaDB connection successful!');
    console.log('Listings:', rows);
  } catch (error) {
    console.error('MariaDB connection failed:', error);
    process.exitCode = 1;
  } finally {
    await db.end();
  }
}

main();