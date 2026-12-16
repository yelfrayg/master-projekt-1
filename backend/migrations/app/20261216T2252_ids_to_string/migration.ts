#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/433df865f76c0942e6c596d9dc717aacdb322ab80971dedb0c01d68840fdee91/contract';
import endContract from '../../snapshots/433df865f76c0942e6c596d9dc717aacdb322ab80971dedb0c01d68840fdee91/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/bbea5cb92dbe58c133db9509aab78fa2369cac0a15c457bd2688dc3d602de73a/contract';
import startContract from '../../snapshots/bbea5cb92dbe58c133db9509aab78fa2369cac0a15c457bd2688dc3d602de73a/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      ...this.renameTable({ schema: 'public', table: 'Carpark_static', to: 'carpark_static' }),
      ...this.renameTable({ schema: 'public', table: 'Carpark_dynamic', to: 'carpark_dynamic' }),
      ...this.renameTable({ schema: 'public', table: 'Votings', to: 'votings' }),
      this.dropDefault({ schema: 'public', table: 'carpark_static', column: 'id' }),
      this.alterColumnType({
        schema: 'public',
        table: 'carpark_dynamic',
        column: 'carparkId',
        type: 'text',
        operationClass: 'widening',
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'carpark_static',
        column: 'id',
        type: 'text',
        operationClass: 'widening',
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'votings',
        column: 'carparkId',
        type: 'text',
        operationClass: 'widening',
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
