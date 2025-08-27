const request = require('supertest');
const app = require('../src/app');
const store = require('../src/data/transactionsStore');

beforeEach(() => {
  store.reset();
});

describe('Transactions API', () => {
  test('GET /api/transactions → 200, array, first type is "deposit"', async () => {
    const res = await request(app).get('/api/transactions');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]).toMatchObject({ type: 'deposit' });
  });

  test('POST /api/transactions → add {id:3,type:"transfer",amount:2000}', async () => {
    const payload = { id: 3, type: 'transfer', amount: 2000 };
    const res = await request(app).post('/api/transactions').send(payload);
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject(payload);

    const getRes = await request(app).get('/api/transactions');
    expect(getRes.body.find(t => t.id === 3)).toMatchObject(payload);
  });

  test('PUT /api/transactions/:id → update id=2 amount to 700', async () => {
    const res = await request(app)
      .put('/api/transactions/2')
      .send({ amount: 700 });
    expect(res.status).toBe(200);
    expect(res.body.amount).toBe(700);

    const getRes = await request(app).get('/api/transactions');
    const t2 = getRes.body.find(t => t.id === 2);
    expect(t2.amount).toBe(700);
  });

  test('DELETE /api/transactions/:id → delete id=1 and check it no longer exists', async () => {
    const delRes = await request(app).delete('/api/transactions/1');
    expect(delRes.status).toBe(200);
    expect(Array.isArray(delRes.body)).toBe(true);
    expect(delRes.body.find(t => t.id === 1)).toBeUndefined();

    const getRes = await request(app).get('/api/transactions');
    expect(getRes.body.find(t => t.id === 1)).toBeUndefined();
  });
});
