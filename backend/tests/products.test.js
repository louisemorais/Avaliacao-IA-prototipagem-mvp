import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import app from '../src/app.js';
import { errorHandler } from '../src/middlewares/error.middleware.js';

describe('API de produtos', () => {
  let server;
  let baseUrl;

  before(async () => {
    server = app.listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  after(() => new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  }));

  it('informa que a API está funcionando', async () => {
    const response = await fetch(`${baseUrl}/api/health`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.deepEqual(body, { success: true, data: { status: 'ok' } });
  });

  it('lista pelo menos seis produtos', async () => {
    const response = await fetch(`${baseUrl}/api/products`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.success, true);
    assert.ok(body.data.length >= 6);
  });

  it('consulta um produto existente', async () => {
    const response = await fetch(`${baseUrl}/api/products/1`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.data.id, 1);
    assert.equal(body.data.name, 'X-Burger');
  });

  it('retorna 404 para produto inexistente', async () => {
    const response = await fetch(`${baseUrl}/api/products/999`);
    const body = await response.json();

    assert.equal(response.status, 404);
    assert.equal(body.success, false);
    assert.equal(body.message, 'O conteúdo solicitado não está disponível.');
    assert.deepEqual(body.errors, []);
  });

  it('filtra produtos por categoria', async () => {
    const response = await fetch(`${baseUrl}/api/products?category=Bebidas`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.ok(body.data.length > 0);
    assert.ok(body.data.every((product) => product.category === 'Bebidas'));
  });

  it('permite origens locais do frontend mesmo em portas alternativas do Vite', async () => {
    const response = await fetch(`${baseUrl}/api/products`, {
      method: 'OPTIONS',
      headers: {
        origin: 'http://localhost:8081',
        'access-control-request-method': 'GET'
      }
    });

    assert.equal(response.status, 204);
    assert.equal(response.headers.get('access-control-allow-origin'), 'http://localhost:8081');
  });

  it('não autoriza origens externas', async () => {
    const response = await fetch(`${baseUrl}/api/products`, {
      headers: { origin: 'https://example.com' }
    });

    assert.equal(response.headers.get('access-control-allow-origin'), null);
  });

  it('não inclui detalhes do caminho em rotas inexistentes', async () => {
    const response = await fetch(`${baseUrl}/api/private-resource?token=private-value`);
    const body = await response.json();

    assert.equal(response.status, 404);
    assert.equal(body.message, 'O conteúdo solicitado não está disponível.');
    assert.equal(JSON.stringify(body).includes('private-value'), false);
    assert.equal(JSON.stringify(body).includes('/api/private-resource'), false);
  });

  it('não inclui mensagens de parser ao receber JSON inválido', async () => {
    const response = await fetch(`${baseUrl}/api/orders`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: '{invalid-json'
    });
    const body = await response.json();

    assert.equal(response.status, 400);
    assert.equal(body.message, 'Não foi possível processar a solicitação.');
    assert.deepEqual(body.errors, []);
    assert.equal(JSON.stringify(body).includes('invalid-json'), false);
  });

  it('não inclui detalhes internos em respostas de erro inesperado', () => {
    let responseStatus;
    let responseBody;
    const originalConsoleError = console.error;
    console.error = () => {};

    try {
      errorHandler(
        new Error('Database password=private-value at C:\\internal\\db.js'),
        {},
        {
          status(status) {
            responseStatus = status;
            return this;
          },
          json(body) {
            responseBody = body;
          }
        },
        () => {}
      );
    } finally {
      console.error = originalConsoleError;
    }

    assert.equal(responseStatus, 500);
    assert.deepEqual(responseBody, {
      success: false,
      message: 'Não foi possível concluir a solicitação.',
      errors: []
    });
    assert.equal(JSON.stringify(responseBody).includes('private-value'), false);
  });
});
