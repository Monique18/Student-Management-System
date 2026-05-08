import 'dotenv/config';
import { DataSource } from 'typeorm';

export default new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST|| 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || 'Mp726957395!',
  database: process.env.DB_NAME  || 'studentSystem_db',

  entities: ['src/**/*.entity.ts'],
  migrations: ['src/db/migrations/*.ts'],

  synchronize: false,
});