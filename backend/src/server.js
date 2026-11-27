import 'dotenv/config';
import app from './app.js';

const port = Number(process.env.PORT) || 3000;

const server = app.listen(port, () => {
  console.log(`API do Cardápio Digital disponível na porta ${port}.`);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`A porta ${port} já está em uso. A API pode já estar rodando; verifique http://localhost:${port}/api/health ou encerre a instância anterior com Ctrl+C.`);
    process.exitCode = 1;
    return;
  }

  throw error;
});
