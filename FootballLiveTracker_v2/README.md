# FootballLiveTracker (Frontend + Proxy Backend)

Projeto pronto para deploy (Vercel recommended). Frontend está em `public/`. Backend proxy em `api/` (serverless functions) que encaminham requests para **API-FOOTBALL** usando a chave em `API_FOOTBALL_KEY`.

## Arquitetura
- `public/` — frontend estático (HTML/CSS/JS)
- `api/` — serverless endpoints (Vercel) que fazem proxy para api-football
- `package.json` — dependências (apenas para deploy platforms que requerem it)

## Variáveis de ambiente
Configure `API_FOOTBALL_KEY` com sua chave grátis da API-Football.

## Endpoints disponíveis (proxy)
- `GET /api/fixtures/live` -> proxies to `/fixtures?live=all`
- `GET /api/fixtures/:id/statistics` -> proxies to `/fixtures/statistics?fixture={id}`
- `GET /api/leagues?country={country}` -> proxies to `/leagues?country={country}`
- `GET /api/fixtures/byLeague?league={id}&season={year}` -> proxies to `/fixtures?league={id}&season={year}`

## Deploy (Vercel)
1. Crie um repositório GitHub com este projeto.
2. No Vercel, conecte o repositório e defina a variável `API_FOOTBALL_KEY`.
3. Deploy; o frontend ficará disponível em `https://<seu-projeto>.vercel.app/`.

Observação: se preferir hospedar o backend como servidor Express, existe uma rota alternativa `server/` (não incluída aqui). As serverless functions são ideais para deploy rápido e evitam CORS.

