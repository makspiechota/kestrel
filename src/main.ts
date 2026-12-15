// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import { startKestrel } from './deployment/kestrel.gen.ts';

const databaseUrl = process.env['KESTREL_DATABASE_URL'];
if (!databaseUrl) throw new Error('Set KESTREL_DATABASE_URL to the Postgres database Kestrel keeps its data in, such as postgres://localhost/kestrel.');
const tokenSecret = process.env['KESTREL_TOKEN_SECRET'];
if (!tokenSecret) throw new Error('Set KESTREL_TOKEN_SECRET to the secret tokens are signed with.');

const running = await startKestrel({
  databaseUrl,
  tokenSecret,
  port: Number(process.env['PORT'] ?? 3000),
  host: process.env['HOST'] ?? '0.0.0.0',
});
console.log(`Kestrel listening on ${running.url}`);
process.once('SIGTERM', () => void running.close());
