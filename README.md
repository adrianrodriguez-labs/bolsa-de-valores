# BolsaBO

> App móvil de inversión DCA para Bolivia — invertí a largo plazo en ETFs globales (VOO, QQQ, oro) desde tu celular, con recomendaciones personalizadas y competencia anónima.

[![Status](https://img.shields.io/badge/status-MVP%20in%20progress-yellow)]()
[![License](https://img.shields.io/badge/license-UNLICENSED-red)]()
[![Stack](https://img.shields.io/badge/stack-RN%20%2B%20Fastify%20%2B%20Postgres-blue)]()
[![Docker](https://img.shields.io/badge/docker-ready-2496ED?logo=docker&logoColor=white)]()

---

## 📖 Tabla de contenidos

- [Visión](#-visión)
- [Features](#-features)
- [Arquitectura](#-arquitectura)
- [Stack técnico](#-stack-técnico)
- [Quickstart local (Docker)](#-quickstart-local-docker)
- [Estructura del monorepo](#-estructura-del-monorepo)
- [Roadmap](#-roadmap)
- [Modelo de negocio](#-modelo-de-negocio)
- [Gamificación](#-gamificación)
- [Legal y compliance](#-legal-y-compliance-asfi--uif)
- [Seguridad](#-seguridad)
- [Contribuir](#-contribuir)

---

## 🎯 Visión

BolsaBO permite a cualquier boliviano invertir automáticamente en índices globales (NASDAQ-100, S&P 500, oro) usando **DCA (Dollar-Cost Averaging)**: aportes pequeños y frecuentes en Bs que se convierten a USD y compran fracciones de ETFs vía un custodio regulado en USA.

**Usuario objetivo**: ahorrista de largo plazo que quiere hacer crecer su dinero fuera de BOB sin complicarse con brokers internacionales manuales.

---

## ✨ Features

### MVP (Fase 1 — simulado)
- 🔐 Autenticación con CI/Pasaporte + OCR + biometría
- 📊 Portafolio simulado con cotizaciones reales (delay 15 min)
- 💸 DCA automático: aporte semanal/mensual en Bs
- 📈 Dashboard con rendimiento % y Bs
- 🔔 Recordatorios push
- 🧪 Backtest del algoritmo recomendado

### Fase 2 — Real
- 🏦 Integración con Agencia de Bolsa boliviana + custodio USA (DriveWealth/Alpaca)
- 💳 Rampa de pagos Bs↔USD (Tigo Money, QR, transferencia PyP)
- 📋 KYC/AML productivo (Sumsub)
- 🇧🇴 Reportes automáticos a UIF

### Fase 3 — Gamificación
- 🏆 Leaderboard por alias (nunca nombre real)
- 🥉🥈🥇💎 Ligas por tramos (Bronce / Plata / Oro / Diamante)
- 🎖️ Badges y retos
- 👥 Copy-trading anónimo (monetizable)

---

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────────────────────┐
│   Mobile App (iOS + Android)                            │
│   React Native + Expo + TypeScript                      │
└────────────────────────┬────────────────────────────────┘
                         │ HTTPS / TLS 1.3
                         ▼
┌─────────────────────────────────────────────────────────┐
│   API Gateway (Fastify + Node 22)                       │
│   Auth • Portfolios • DCA Jobs • Leaderboard            │
└──┬──────────────┬──────────────┬───────────────────┬────┘
   │              │              │                   │
   ▼              ▼              ▼                   ▼
┌──────┐    ┌─────────┐    ┌──────────┐       ┌──────────┐
│ PG16 │    │ Redis   │    │ Polygon  │       │ Broker   │
│ DB   │    │ BullMQ  │    │ Market   │       │ (DW/APCA)│
└──────┘    └─────────┘    │ Data     │       └──────────┘
                           └──────────┘
```

---

## 🛠️ Stack técnico

| Capa | Tecnología |
|---|---|
| **Mobile** | React Native + Expo SDK 51 + TypeScript + expo-router |
| **UI** | Tamagui / NativeWind + Victory Native XL |
| **Estado** | Zustand + TanStack Query |
| **Backend** | Node.js 22 + Fastify + TypeScript |
| **DB** | PostgreSQL 16 + Drizzle ORM |
| **Cache / Queues** | Redis 7 + BullMQ |
| **Auth** | Supabase Auth (o Clerk) + biometría local |
| **KYC** | Sumsub / Didit (OCR + liveness) |
| **Market data** | Polygon.io |
| **Broker USA** | DriveWealth o Alpaca Broker API |
| **Pagos BO** | Tigo Money, BNB QR, PyP |
| **Observability** | Sentry + PostHog + Grafana Cloud |
| **Monorepo** | Turborepo + pnpm workspaces |
| **Containers** | Docker + docker-compose |
| **CI/CD** | GitHub Actions + EAS Build |

---

## 🚀 Quickstart local (Docker)

### Requisitos
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) 24+
- [Node.js](https://nodejs.org/) 22+
- [pnpm](https://pnpm.io/) 9+
- Git

### Setup

```bash
# 1. Clonar
git clone <este-repo>
cd "PROYECTO DE GESTION DE BOLSA DE VALORES"

# 2. Copiar variables de entorno
cp .env.example .env

# 3. Levantar stack completo (Postgres + Redis + API)
docker compose up -d

# 4. Ver logs de la API
docker compose logs -f api

# 5. Verificar health
curl http://localhost:3000/health
```

### Comandos útiles

| Comando | Descripción |
|---|---|
| `docker compose up -d` | Levanta toda la stack en background |
| `docker compose down` | Apaga todo (volúmenes persisten) |
| `docker compose down -v` | Apaga y BORRA datos de Postgres |
| `docker compose logs -f api` | Logs en vivo de la API |
| `docker compose exec api sh` | Shell dentro del contenedor API |
| `docker compose exec db psql -U bolsabo -d bolsabo` | Consola PostgreSQL |
| `pnpm --filter api db:migrate` | Correr migraciones Drizzle |
| `pnpm --filter api db:studio` | Drizzle Studio (GUI de DB) |

### Servicios expuestos localmente

| Servicio | Puerto | Credenciales |
|---|---|---|
| API Fastify | `http://localhost:3000` | — |
| PostgreSQL | `localhost:5432` | `bolsabo` / `bolsabo_dev` |
| Redis | `localhost:6379` | — |
| Drizzle Studio | `http://localhost:4983` | (tras correr `db:studio`) |

---

## 📁 Estructura del monorepo

```
PROYECTO DE GESTION DE BOLSA DE VALORES/
├── apps/
│   ├── api/                    # Backend Fastify + TS
│   │   ├── src/
│   │   │   ├── routes/         # Endpoints HTTP
│   │   │   ├── services/       # Lógica de negocio
│   │   │   ├── jobs/           # BullMQ workers (DCA, rebalanceo)
│   │   │   ├── db/             # Drizzle schema + migrations
│   │   │   └── server.ts       # Entrypoint
│   │   ├── Dockerfile
│   │   └── package.json
│   └── mobile/                 # React Native + Expo
│       ├── app/                # expo-router screens
│       ├── components/
│       └── package.json
├── packages/
│   ├── shared/                 # Tipos y utilidades compartidas
│   │   ├── types.ts            # Contratos API
│   │   └── money.ts            # Aritmética decimal segura
│   └── algorithms/             # Motor de recomendación (TS puro)
│       ├── dca.ts              # Dollar-Cost Averaging
│       └── risk-profile.ts     # Scoring perfil inversor
├── docs/
│   ├── PLAN.md                 # Plan maestro completo
│   ├── LEGAL-ASFI.md           # Análisis regulatorio Bolivia
│   ├── PRICING.md              # Modelo de negocio detallado
│   └── SECURITY.md             # Controles de seguridad fintech
├── docker-compose.yml
├── turbo.json
├── pnpm-workspace.yaml
├── package.json
└── README.md
```

---

## 🗺️ Roadmap

### ✅ Fase 0 — Setup (semanas 1–3)
- [x] Plan maestro
- [ ] Scaffolding monorepo + Docker
- [ ] Diseño Figma (8 pantallas)
- [ ] Selección partner broker
- [ ] Registro ASFI como robo-advisor educativo

### 🚧 Fase 1 — MVP simulado (semanas 4–14)
- [ ] Auth con CI/pasaporte (OCR + selfie)
- [ ] Onboarding + test perfil de riesgo
- [ ] Portafolio simulado con cotizaciones reales
- [ ] Motor DCA automático
- [ ] Dashboard rendimiento
- [ ] Push notifications
- [ ] Backtest histórico

### 🔒 Fase 2 — Alpha real cerrado (semanas 15–28)
- [ ] Contrato con Agencia de Bolsa BO
- [ ] Contrato con DriveWealth/Alpaca
- [ ] KYC productivo (Sumsub)
- [ ] Rampa pagos Bs↔USD
- [ ] Compliance UIF

### 🌎 Fase 3 — Beta pública (semanas 29+)
- [ ] Gamificación completa
- [ ] Referral program
- [ ] Premium tier
- [ ] Marketing BO

---

## 💰 Modelo de negocio

> Ver [docs/PRICING.md](docs/PRICING.md) para el detalle completo.

| Stream | Monto | Justificación |
|---|---|---|
| **Forex spread** Bs→USD | 0.8% | Estándar LATAM |
| **Management fee** anual | 0.8% | Rebalanceo + recomendaciones |
| **Retiro** | $0.99 + 0.5% | Cubre costos de liquidación |
| **BolsaBO+ Premium** | Bs 39/mes | Copy-trading, IA, sin fees |

**Break-even**: ~6,000 usuarios activos con AUM promedio $400.
**Take efectivo total**: ~1.8% – 2.5% anual sobre dinero del usuario (competitivo vs Hapi).

---

## 🏆 Gamificación

Los 4 modos se complementan y nunca revelan identidad real:

- **Leaderboard por alias**: ranking por % rendimiento, nunca por monto absoluto
- **Ligas por tramos**: Bronce / Plata / Oro / Diamante (según AUM) — novatos compiten entre novatos
- **Badges**: logros individuales ("3 meses HODL", "Diversificación", "Resistió caída 10%")
- **Copy-trading**: seguir estrategia de top-traders anónimos → 0.2% extra fee split 50/50 con líder

---

## ⚖️ Legal y compliance (ASFI + UIF)

> Ver [docs/LEGAL-ASFI.md](docs/LEGAL-ASFI.md) para el detalle.

- **MVP**: robo-advisor educativo (Ruta B) — sin intermediación, sin captación, sin licencia
- **Producción**: partner con Agencia de Bolsa licenciada por ASFI (Sudaval, BNB Valores, Credibolsa)
- **Antilavado**: registro como Sujeto Obligado ante UIF (Ley 262)
- **Datos personales**: cumplimiento Ley 164

---

## 🔐 Seguridad

- TLS 1.3 en tránsito, AES-256 en reposo
- Secretos en AWS Secrets Manager / Doppler (nunca en el repo)
- 2FA obligatorio + biometría
- Logs inmutables de transacciones (hash-chain)
- Pentest anual
- Dependencias auditadas (`pnpm audit`, `semgrep`, `gitleaks` en CI)
- **Nunca** usar floats para dinero — siempre `dinero.js` o `Decimal`

---

## 🤝 Contribuir

Este es un proyecto cerrado por ahora (equipo de 2). Si te interesa colaborar, contactame.

---

## 📄 Licencia

UNLICENSED — Todos los derechos reservados. Uso no autorizado prohibido.

---

**⚠️ Disclaimer**: BolsaBO no es asesor financiero licenciado por ASFI. Las recomendaciones son educativas. Invertí solo lo que puedas perder.
