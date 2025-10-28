const express = require('express');
const router = express.Router();
const { authorizationUrl, oauth2Client, google } = require('../config/googleApi');
const authMiddleware = require('../middlewares/authMiddleware');

// 1. Rota para iniciar o processo de autenticação do Google
router.get('/auth', (req, res) => {
    // O usuário é redirecionado para a página de permissão do Google
    res.redirect(authorizationUrl);
});

// 2. Rota de callback após o usuário conceder permissão
router.get('/callback', async (req, res) => {
    const { code } = req.query;
    try {
        // Troca o código de autorização por tokens de acesso
        const { tokens } = await oauth2Client.getToken(code);
        oauth2Client.setCredentials(tokens);

        // O ideal seria salvar tokens.refresh_token no banco para o usuário logado
        // Por simplicidade, vamos apenas retornar a mensagem de sucesso

        res.send('Autenticação com o Google Calendar concluída com sucesso! Você pode fechar esta janela.');
    } catch (error) {
        console.error('Erro ao autenticar com o Google:', error);
        res.status(500).send('Erro na autenticação do Google.');
    }
});

// 3. Exemplo de rota protegida para criar um evento no Google Calendar (Requer JWT)
router.post('/event', authMiddleware, async (req, res) => {
    // ESTA ROTA É APENAS UM EXEMPLO.
    // Requer que o token do Google tenha sido salvo e carregado no oauth2Clien para o usuário atual antes desta chamada.

    try {
        const calendar = google.calendar({ version: 'v3', auth: oauth2Client });
        const event = {
            'summary': req.body.title || 'Novo Evento da Agenda Pessoal',
            'description': req.body.description || 'Criado via API',
            'start': {
                'dateTime': req.body.startDate || new Date().toISOString(),
                'timeZone': 'America/Sao_Paulo',
            },
            'end': {
                'dateTime': req.body.endDate || new Date(new Date().getTime() + 60 * 60 * 1000).toISOString(),
                'timeZone': 'America/Sao_Paulo',
            },
        };

        const response = await calendar.events.insert({
            calendarId: 'primary',
            resource: event,
        });

        res.status(201).json({ msg: 'Evento criado no Google Calendar!', eventId: response.data.id });
    } catch (error) {
        console.error('Erro ao criar evento no Google:', error.message);
        res.status(500).send('Erro ao criar evento no Google Calendar.');
    }
});

module.exports = router;