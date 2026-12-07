const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.status(200).type('html').send(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Hola Mundo - Práctica Final DevOps</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
      background: linear-gradient(135deg, #0f172a, #1e293b);
      color: #f8fafc;
    }
    .card {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 16px;
      padding: 2.5rem 3rem;
      text-align: center;
      max-width: 520px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.35);
    }
    h1 { margin: 0 0 0.75rem; font-size: 2.25rem; color: #38bdf8; }
    p { margin: 0.5rem 0; color: #cbd5e1; line-height: 1.5; }
    .badge {
      display: inline-block;
      margin-top: 1.25rem;
      padding: 0.35rem 0.85rem;
      border-radius: 999px;
      background: rgba(56, 189, 248, 0.15);
      color: #7dd3fc;
      font-size: 0.875rem;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <main class="card">
    <h1>Hola Mundo</h1>
    <p>Práctica Final DevOps CI/CD con GitHub Actions, Docker Hub y Render.</p>
    <span class="badge">Desplegado automáticamente con CI/CD</span>
  </main>
</body>
</html>`);
});

app.get('/api/hello', (req, res) => {
  res.status(200).json({
    message: 'Hola Mundo',
    status: 'ok'
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy'
  });
});

module.exports = app;
