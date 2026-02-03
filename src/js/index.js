const moodTextArea = document.getElementById('mood-textarea');
const searchButton = document.getElementById('search-button');

function setupEventListeners() {
    moodTextArea.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            handleSearch();
        }
    });

    searchButton.addEventListener('click', handleSearch);
}


// Função para integração com n8n
async function callN8nWebhook(mood) {
    const response = await fetch('https://tiagoblink182.app.n8n.cloud/webhook-test/botflix4ec8d', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ userPrompt: mood }),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return response.json();
}

// Função para integração com Gemini API (Google AI)
async function callGeminiAPI(prompt) {
    // Agora isso chama o endpoint do servidor local que mantém a API key segura
    const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
    });
    if (!response.ok) throw new Error(`Gemini proxy error! status: ${response.status}`);
    return response.json();
}

// Função para integração com TMDB API
async function callTMDBAPI(query) {
    // Chama o endpoint do servidor que injeta a API key do TMDB
    const url = `/api/tmdb?query=${encodeURIComponent(query)}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`TMDB proxy error! status: ${response.status}`);
    return response.json();
}

// Função principal para orquestrar as integrações
async function handleSearch() {
    const mood = moodTextArea.value.trim();
    if (!mood) {
        alert('Preencha o campo de humor!');
        return;
    }
    try {
        // 1. Chama n8n webhook
        const n8nData = await callN8nWebhook(mood);
        // 2. Chama Gemini API (exemplo: para gerar sugestão de filme baseada no humor)
        const geminiData = await callGeminiAPI(mood);
        // 3. Chama TMDB API (exemplo: busca filmes sugeridos pelo Gemini)
        // Aqui você pode extrair o texto do Gemini e usar como query para TMDB
        const tmdbQuery = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text || mood;
        const tmdbData = await callTMDBAPI(tmdbQuery);
        // Exemplo de uso dos dados
        console.log('n8n:', n8nData);
        console.log('Gemini:', geminiData);
        console.log('TMDB:', tmdbData);
        // Aqui você pode atualizar o DOM com os resultados
    } catch (error) {
        console.error('Error during integration:', error);
        alert('Ocorreu um erro ao buscar os filmes. Tente novamente mais tarde.');
    }
}

setupEventListeners();
