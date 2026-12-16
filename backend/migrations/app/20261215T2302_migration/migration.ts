#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/bbea5cb92dbe58c133db9509aab78fa2369cac0a15c457bd2688dc3d602de73a/contract';
import endContract from '../../snapshots/bbea5cb92dbe58c133db9509aab78fa2369cac0a15c457bd2688dc3d602de73a/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Carpark_dynamic',
        columns: [
          col('carparkId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('flag', 'text', {
            notNull: true,
            default: lit('FAILED'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('lastUpdated', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('occupancy', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('CLOSED'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [primaryKey(['carparkId', 'lastUpdated'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Carpark_static',
        columns: [
          col('capacity', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('location', 'jsonb', { notNull: true, codecRef: { codecId: 'pg/jsonb@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Votings',
        columns: [
          col('carparkId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('lastUpdated', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('vote', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Carpark_dynamic',
        index: 'Carpark_dynamic_carparkId_idx_45fb0f63',
        columns: ['carparkId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Votings',
        index: 'Votings_carparkId_lastUpdated_idx_bdb92419',
        columns: ['carparkId', 'lastUpdated'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Carpark_dynamic',
        foreignKey: {
          name: 'Carpark_dynamic_carparkId_fkey',
          columns: ['carparkId'],
          references: { schema: 'public', table: 'Carpark_static', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Votings',
        foreignKey: {
          name: 'Votings_carparkId_lastUpdated_fkey',
          columns: ['carparkId', 'lastUpdated'],
          references: {
            schema: 'public',
            table: 'Carpark_dynamic',
            columns: ['carparkId', 'lastUpdated'],
          },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
