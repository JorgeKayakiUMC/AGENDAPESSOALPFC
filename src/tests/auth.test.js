const request = require('supertest');
// Assumindo que app.js está um nível acima
const app = require('../../app');
require('./setup');

describe('API de Autenticação (/api/auth)', () => {
    const testUser = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
    };

    // Teste 1: Cadastro de Usuário (Success)
    it('deve registrar um novo usuário', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send(testUser);

        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('token');
    });

    // Teste 2: Cadastro de Usuário (Fail - Usuário Existente)
    it('não deve registrar um usuário se o email já existe', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send(testUser);

        expect(res.statusCode).toEqual(400);
        expect(res.body.msg).toBe('O usuário já existe.');
    });

    // Teste 3: Login de Usuário (Success)
    it('deve logar o usuário e retornar um token JWT', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                email: testUser.email,
                password: testUser.password,
            });

        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('token');
    });

    // Teste 4: Login de Usuário (Fail - Senha Incorreta)
    it('não deve logar com senha incorreta', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                email: testUser.email,
                password: 'wrongpassword',
            });

        expect(res.statusCode).toEqual(400);
        expect(res.body.msg).toBe('Credenciais inválidas.');
    });
});