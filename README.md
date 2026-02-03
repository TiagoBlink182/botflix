# BotFlix - Proxy de API para chaves seguras

Este pequeno servidor Express fornece endpoints proxy para manter suas API keys no servidor em vez de expô-las no cliente.

Configuração rápida:

1. Copie `.env.example` para `.env` e preencha as chaves.
2. Instale dependências:

```bash
npm install
```

3. Inicie o servidor:

```bash
npm start
```

O servidor serve os arquivos estáticos do projeto e disponibiliza os endpoints:
- `POST /api/gemini` - envia { prompt } no body
- `GET /api/tmdb?query=...` - busca filmes no TMDB
🎬 BotFlix

BotFlix é um site interativo que sugere filmes de acordo com o humor do usuário no momento.
Basta digitar como você está se sentindo (ex: cansado, animado, romântico, tenso) e o BotFlix recomenda filmes ideais para aquele estado emocional.

O objetivo do projeto é tornar a escolha de um filme mais simples, intuitiva e personalizada.

⚠️ Observação importante

Este projeto pode não estar funcionando corretamente no momento.
As integrações com as APIs (IA generativa e base de dados de filmes) estão limitadas, pois o acesso está sendo feito através de planos gratuitos, que possuem restrições de uso, cota e requisições simultâneas.

O objetivo principal deste projeto é demonstrar a arquitetura, a lógica de integração e a experiência do usuário, e não o uso irrestrito das APIs em produção.