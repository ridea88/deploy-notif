const request = require('supertest');
const app = require('./app');

describe('Pengujian API Express.js', () => {
    it('Harusnya mengembalikan hasil 5 + 5 = 10', async () => {
        
        const res = await request(app).get('/hitung');
        
        
        expect(res.statusCode).toEqual(200);
 
        expect(res.body.total).toEqual(10); 
    });
});