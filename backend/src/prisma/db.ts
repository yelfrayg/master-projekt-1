import dotenv from 'dotenv';
import { resolve } from 'node:path';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

dotenv.config({ path: resolve(__dirname, '../../.env') });

export const contract = contractFromJson<Contract>(contractJson);

const databaseUrl = process.env['DATABASE_URL'];
if (!databaseUrl) {
  throw new Error(`DATABASE_URL is missing. Expected it in ${resolve(__dirname, '../../.env')}.`);
}

export const db = postgres({
  contract,
  url: databaseUrl,
});
