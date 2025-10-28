// backend/app.js
const express = require('express');
const { sequelize, connectDB } = require('./src/config/database');
const cors = require('cors');

// Importação das rotas
const authRoutes = require('./src/routes/authRoutes');
const eventsRoutes = require('./src/routes/eventsRoutes');
const tasksRoutes = require('./src/routes/tasksRoutes');
const dashboardRoutes = require('./src/routes/dashboardRoutes'); // NOVO
const googleRoutes = require('./src/routes/googleRoutes');       // NOVO

const app = express();

const syncModels = async () => {
    try {
        await sequelize.sync({ alter: true });
        console.log('Modelos sincronizados com o banco de dados.');
    } catch (error) {
        console.error('Erro ao sincronizar modelos:', error);
    }
};

connectDB();
syncModels();

app.use(express.json());
app.use(cors());

// Rotas da API
app.use('/api/auth', authRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/tasks', tasksRoutes);
app.use('/api/dashboard', dashboardRoutes); // NOVO ENDPOINT
app.use('/api/google', googleRoutes);      // NOVO ENDPOINT DE INTEGRAÇÃO

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});