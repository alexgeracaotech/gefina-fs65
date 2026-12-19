import express from 'express';

import pool from './database.ts';

import invoiceRouter from './routes/invoice.route.ts';

const app = express();

app.get('/api/health', async (_req, res) => {
  const connect = await pool.query('SELECT version();');

  res.status(200).json({
    server: 'Server is running.',
    database: connect.rows[0].version ? 'Database available.' : 'Database unavailable.'
  })
});

app.use('/api/invoices', invoiceRouter);

app.use(express.static('../web/dist'));

app.use((_req, res) =>
  res.status(404).json({
    error: {
      status: 404,
      message: 'Recurso não encontrado.'
    }
  })
);

app.listen(process.env.PORT);
