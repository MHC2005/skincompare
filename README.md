# CS2 Skin Comparator — MVP

Aplicación **MVP** para buscar skins de CS2 y comparar precios entre múltiples marketplaces.

## Stack
- **Frontend**: React + Vite + TypeScript + TailwindCSS
- **Backend**: Python + Flask (API REST) con adapters "mock" extensibles
- **Docker**: `docker-compose` para levantar todo
- **Zona horaria**: America/Montevideo
- **i18n base**: es-UY (copys simples)

> Este proyecto incluye **adapters mock** para demostrar la arquitectura sin depender de APIs externas.
> Podrás agregar adapters reales luego.

---

## Requisitos
- Docker y Docker Compose **o** (para correr localmente):
  - Node 20+
  - Python 3.11+
  - pnpm o npm

## Desarrollo local (sin Docker)
Terminal 1 (backend):
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env  # opcional
flask --app app run --host 0.0.0.0 --port 8000
```

Terminal 2 (frontend):
```bash
cd frontend
pnpm i  # o npm i
pnpm dev  # o npm run dev
```
Frontend se expone en `http://localhost:5173` y backend en `http://localhost:8000`.

## Con Docker
```bash
docker-compose up --build
```
- Frontend: http://localhost:5173
- Backend: http://localhost:8000

## Variables de entorno
Crea `backend/.env` si lo necesitás:
```
FLASK_ENV=development
CORS_ORIGINS=http://localhost:5173
DEFAULT_CURRENCY=USD
MARKETS_ENABLED=mock_a,mock_b,mock_c
```

## Estructura
```
cs2-skin-comparator/
├─ backend/
│  ├─ app.py
│  ├─ config.py
│  ├─ models.py
│  ├─ adapters/
│  │  ├─ base.py
│  │  ├─ mock_market.py
│  ├─ services/
│  │  ├─ currency_service.py
│  │  └─ search_service.py
│  ├─ requirements.txt
│  ├─ Dockerfile
│  └─ .env.example
├─ frontend/
│  ├─ src/
│  │  ├─ main.tsx
│  │  ├─ App.tsx
│  │  ├─ api.ts
│  │  ├─ i18n.ts
│  │  ├─ components/
│  │  │  ├─ SearchBar.tsx
│  │  │  └─ ResultsTable.tsx
│  │  └─ styles.css
│  ├─ index.html
│  ├─ package.json
│  ├─ tsconfig.json
│  ├─ vite.config.ts
│  ├─ postcss.config.cjs
│  ├─ tailwind.config.cjs
│  ├─ Dockerfile
│  └─ pnpm-lock.yaml (vacío para reproducibilidad)
├─ docker-compose.yml
└─ Makefile
```

## Agregar un nuevo marketplace
1. Crea un adapter en `backend/adapters/` siguiendo `MarketAdapter` de `adapters/base.py`.
2. Exponelo en `adapters/__init__.py` y agrégalo en `MARKETS_ENABLED` (env).
3. Implementa autenticación y normalización de precios.

## Criterios de aceptación (MVP)
- Buscar “AK-47 Redline” muestra al menos 3 resultados (mock) con precios y moneda convertida.
- Orden por precio funciona; mejor oferta resaltada.
- Filtros por exterior y StatTrak operativos.
- API responde en <1.5s con mocks.
