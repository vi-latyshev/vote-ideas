import { DataSource } from 'typeorm';
import path from 'path';

import { Vote } from '../entities/typeorm/vote';
import { Idea } from '../entities/typeorm/idea';

import type { IsolationLevel } from 'typeorm/driver/types/IsolationLevel';
import type { EntityManager, Repository } from 'typeorm';
import type { DatabaseConfig } from '../config';

export interface DatabaseRepositories {
    idea: Repository<Idea>;
    vote: Repository<Vote>;
}

export class DatabaseService {
  private _dataSource: DataSource;

  constructor(config: DatabaseConfig) {
      this._dataSource = new DataSource({
          type: 'postgres',
          host: config.host,
          port: config.port,
          username: config.username,
          password: config.password,
          database: config.database,
          entities: [path.join(__dirname, '../entities/typeorm/*.{ts,js}')],
          migrations: [path.join(__dirname, '../migrations/*.{ts,js}')],
          synchronize: false,
          logging: config.logging,
          migrationsTableName: 'migrations',
          migrationsRun: true,
      });
  }

  get transactionManager(): EntityManager {
      return this._dataSource.manager;
  }

  get repositories(): DatabaseRepositories {
      return {
          idea: this._dataSource.getRepository(Idea),
          vote: this._dataSource.getRepository(Vote),
      };
  }

  async run(): Promise<void> {
      console.log('Initializing database...');
      await this._dataSource.initialize();
  }

  async shutdown(): Promise<void> {
      await this._dataSource.destroy();
  }

  executeInTransaction<T = void>(
    callback: (transactionManager: EntityManager) => Promise<T>,
    isolationLevel?: IsolationLevel,
  ): Promise<T> {
      if (isolationLevel) {
          return this._dataSource.manager.transaction(isolationLevel, callback);
      }

      return this._dataSource.manager.transaction(callback);
  }
}
