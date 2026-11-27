import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import app from '../src/app.js';

describe('API de pedidos', () => {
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

  async function postOrder(payload) {
    return fetch(`${baseUrl}/api/orders`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload)
    });
  }

  it('cria pedido com vários produtos e calcula subtotais e total', async () => {
    const response = await postOrder({
      items: [
        { productId: 1, quantity: 2, notes: 'Sem cebola' },
        { productId: 5, quantity: 1, notes: '' }
      ]
    });
    const body = await response.json();

    assert.equal(response.status, 201);
    assert.equal(body.success, true);
    assert.ok(body.data.id);
    assert.ok(Number.isNaN(Date.parse(body.data.createdAt)) === false);
    assert.equal(body.data.items[0].subtotal, 49.8);
    assert.equal(body.data.items[0].notes, 'Sem cebola');
    assert.equal(body.data.items[1].subtotal, 6.9);
    assert.equal(body.data.items[1].notes, '');
    assert.equal(body.data.total, 56.7);

    const lookup = await fetch(`${baseUrl}/api/orders/${body.data.id}`);
    const savedOrder = await lookup.json();
    assert.equal(lookup.status, 200);
    assert.deepEqual(savedOrder.data, body.data);
  });

  it('usa preços do catálogo e ignora preço enviado pelo cliente', async () => {
    const response = await postOrder({
      items: [{ productId: 1, quantity: 1, price: 0.01, subtotal: 0, total: 0 }]
    });
    const body = await response.json();

    assert.equal(response.status, 201);
    assert.equal(body.data.items[0].unitPrice, 24.9);
    assert.equal(body.data.items[0].subtotal, 24.9);
    assert.equal(body.data.total, 24.9);
  });

  it('rejeita pedido vazio', async () => {
    const response = await postOrder({ items: [] });
    const body = await response.json();

    assert.equal(response.status, 400);
    assert.equal(body.success, false);
    assert.equal(body.message, 'Não foi possível processar a solicitação.');
    assert.deepEqual(body.errors, []);
  });

  it('rejeita quantidade inválida', async () => {
    for (const quantity of [0, -1, 1.5, '2']) {
      const response = await postOrder({ items: [{ productId: 1, quantity }] });
      assert.equal(response.status, 400);
    }
  });

  it('rejeita produto inexistente no pedido', async () => {
    const response = await postOrder({ items: [{ productId: 999, quantity: 1 }] });
    const body = await response.json();

    assert.equal(response.status, 400);
    assert.equal(body.message, 'Não foi possível processar a solicitação.');
    assert.deepEqual(body.errors, []);
    assert.equal(JSON.stringify(body).includes('999'), false);
  });

  it('rejeita corpo e itens com estrutura inválida', async () => {
    const invalidPayloadResponse = await postOrder(null);
    assert.equal(invalidPayloadResponse.status, 400);

    const invalidItemResponse = await postOrder({ items: ['inválido'] });
    const invalidItemBody = await invalidItemResponse.json();
    assert.equal(invalidItemResponse.status, 400);
    assert.deepEqual(invalidItemBody.errors, []);

    const invalidNotesResponse = await postOrder({
      items: [{ productId: 1, quantity: 1, notes: 10 }]
    });
    assert.equal(invalidNotesResponse.status, 400);
  });

  it('retorna 404 para pedido inexistente', async () => {
    const response = await fetch(`${baseUrl}/api/orders/pedido-inexistente`);
    const body = await response.json();

    assert.equal(response.status, 404);
    assert.equal(body.success, false);
    assert.equal(body.message, 'O conteúdo solicitado não está disponível.');
    assert.deepEqual(body.errors, []);
  });
});
