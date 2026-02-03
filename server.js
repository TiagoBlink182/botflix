require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Proxy para Gemini (Google Generative Language)
app.post('/api/gemini', async (req, res) => {
    try {
        const { prompt } = req.body || {};
        const key = process.env.GEMINI_API_KEY;
        if (!key) return res.status(500).json({ error: 'Gemini API key not configured' });
        const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=' + key;
        const body = { contents: [{ parts: [{ text: prompt || '' }] }] };
        const r = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const data = await r.json();
        res.status(r.status).json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Gemini proxy error' });
    }
});

// Proxy para TMDB
app.get('/api/tmdb', async (req, res) => {
    try {
        const query = req.query.query || '';
        const key = process.env.TMDB_API_KEY;
        if (!key) return res.status(500).json({ error: 'TMDB API key not configured' });
        const url = `https://api.themoviedb.org/3/search/movie?api_key=${key}&query=${encodeURIComponent(query)}`;
        const r = await fetch(url);
        const data = await r.json();
        res.status(r.status).json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'TMDB proxy error' });
    }
});

// Serve arquivos estáticos do projeto (útil para desenvolvimento)
app.use(express.static(__dirname));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
