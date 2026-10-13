# Backend

The Express API connects to MariaDB using `mysql2`. phpMyAdmin is used to
administer the database; the API connects to the MariaDB server, not to
phpMyAdmin.

## Local setup

1. Start MariaDB (for example, from XAMPP) and create a database named
   `thrift_store` in phpMyAdmin, or choose another name for `DB_NAME`.
2. In phpMyAdmin, select that database and import `schema.sql`. This creates
   the `listings` table used by `GET /api/listings`.
3. If `.env` does not exist, copy `.env.example` to `.env`. Otherwise, keep
   your existing file and verify `DB_HOST`, `DB_PORT`, `DB_USER`,
   `DB_PASSWORD`, and `DB_NAME` match MariaDB. Keep `.env` private; it is
   excluded from Git.
4. From this directory, run `npm install`, then `npm run dev`.
5. In a second terminal, start the Angular app from `one` with `npm start`.
   Its development proxy forwards `/api` requests to the backend on port 3000.

Run `npm run test:db` from this directory to check the MariaDB connection and
read the sample listings. The test file is `test.ts` in this directory; there
is no `src/test.ts`.

Check `http://localhost:3000/api/health` to verify the API can reach MariaDB.
The Angular app loads listings from `/api/listings`.

If the backend reports `ER_ACCESS_DENIED_ERROR`, create a MariaDB user in
phpMyAdmin whose host matches `DB_HOST`, and grant it access only to `DB_NAME`.
For example, with the sample settings:

```sql
CREATE USER 'thrift_app'@'127.0.0.1' IDENTIFIED BY 'choose-a-strong-password';
GRANT SELECT ON thrift_store.* TO 'thrift_app'@'127.0.0.1';
```

Set `DB_USER` and `DB_PASSWORD` to that account in `.env`.

The Angular proxy is for local development only. For deployment, host the API
over HTTPS and configure the frontend host to route `/api/**` to that API.
