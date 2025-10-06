import { DataSource } from 'typeorm';
import path from 'path';

const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_DATABASE || 'ideas',
    entities: [path.join(__dirname, '../entities/typeorm/*.{ts,js}')],
    migrations: [path.join(__dirname, '../migrations/*.{ts,js}')],
    synchronize: false,
    logging: process.env.DB_LOGGING === 'true' || true,
    migrationsTableName: 'migrations',
    migrationsRun: false,
});

// eslint-disable-next-line import/no-default-export
export default dataSource;
