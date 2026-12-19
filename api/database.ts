import { Pool } from 'pg';

if (!process.env.DATABASE_URL)
    throw new Error('A variável de ambiente do banco de dados não está disponível.');

export default new Pool({ connectionString: process.env.DATABASE_URL });
