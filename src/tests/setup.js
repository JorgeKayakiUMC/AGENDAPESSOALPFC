const { Sequelize } = require('sequelize');
require('dotenv').config({ path: './.env' }); // Carrega o .env

const sequelize = new Sequelize(
    process.env.TEST_DB_NAME,
    process.env.TEST_DB_USER,
    process.env.TEST_DB_PASSWORD, {
        host: process.env.TEST_DB_HOST,
        dialect: 'postgres',
        logging: false,
    });

beforeAll(async () => {
    try {
        await sequelize.authenticate();
        // Sincroniza os modelos para criar as tabelas no DB de TESTE
        await sequelize.sync({ force: true });
    } catch (error) {
        console.error('Não foi possível conectar ao DB de teste:', error);
        process.exit(1);
    }
});

afterAll(async () => {
    await sequelize.close();
});