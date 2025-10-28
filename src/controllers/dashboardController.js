const Task = require('../models/Task');
const Event = require('../models/Event');
const { Op } = require('sequelize');

exports.getStats = async (req, res) => {
    try {
        const userId = req.user.id;
        const now = new Date();
        const last30Days = new Date(now.setDate(now.getDate() - 30));

        // Regra de Negócio: Contar tarefas concluídas nos últimos 30 dias
        const completedTasksLast30Days = await Task.count({
            where: {
                userId,
                status: 'completed',
                updatedAt: {
                    [Op.gte]: last30Days, // greater than or equal
                },
            },
        });

        // Regra de Negócio: Contar eventos futuros
        const upcomingEvents = await Event.count({
            where: {
                userId,
                startDate: {
                    [Op.gte]: new Date(),
                },
            },
        });

        res.json({
            completedTasksLast30Days,
            upcomingEvents,
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Erro no Servidor');
    }
};