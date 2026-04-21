# Plan Maestro — BolsaBO

> Plan completo del proyecto. Documento vivo — actualizar al cierre de cada fase.

**Última actualización**: 2026-04-21

---

## Contexto

Proyecto greenfield. App móvil (iOS + Android) tipo Hapi para el mercado boliviano. Permite ahorro a largo plazo con DCA en ETFs globales (VOO, QQQ, oro), recomendaciones personalizadas, competencia gamificada anónima, cumpliendo regulación ASFI + UIF.

**Decisiones iniciales confirmadas**:
- MVP híbrido (simulado → real)
- Stack: React Native + Expo + Node/Fastify + Postgres + DriveWealth/Alpaca
- Gamificación: 4 modos (alias, ligas, badges, copy-trading)
- Usuario objetivo: ahorrista largo plazo DCA
- Equipo: 2 personas (bootstrap)

---

## 1. Marco legal en Bolivia — 3 rutas (ASFI)

> Sin cumplimiento ASFI + UIF la app es ilegal en el momento que toque dinero real.

| Ruta | Qué implica | Tiempo | Capital | Riesgo |
|---|---|---|---|---|
| **A. Partner con Agencia de Bolsa licenciada** | Acuerdo con Sudaval, BNB Valores, Credibolsa, Panamerican o BISA SAFI. Tu app es front-end; ellos ejecutan y custodian. | 2–4 meses | Bs 0 licencia, revenue share 30–50% | Bajo |
| **B. Robo-advisor sin intermediación** | Solo educás y recomendás; el usuario ejecuta en su broker. No tocás dinero. | Inmediato | $0 | Bajo |
| **C. Licencia propia Agencia de Bolsa** | Tramitar con ASFI: S.A., capital mínimo, compliance officer, auditoría. | 18–36 meses | ~$1M USD | Muy alto |

### 🎯 Recomendación: Ruta B → Ruta A

- **Fase MVP (meses 1–4)**: Ruta B pura — simulación, sin dinero real, 2 usuarios internos.
- **Fase Alpha real (mes 5+)**: Firmar con Agencia de Bolsa boliviana (Sudaval o BNB Valores son los más activos en valores USA).
- **Extra obligatorio**: Registro como Sujeto Obligado ante UIF Bolivia (Ley 262). KYC con verificación CI/pasaporte + OCR + liveness.

---

## 2. Stack técnico

### Mobile
- React Native + Expo (SDK 51+) + TypeScript
- `expo-router` (file-based)
- Tamagui o NativeWind
- Zustand + TanStack Query
- Victory Native XL / react-native-skia
- `expo-local-authentication` (FaceID/Huella)
- Sumsub SDK o Didit para OCR
- Expo Notifications
- EAS Build

### Backend
- Node.js 22 + Fastify + TypeScript
- Turborepo (monorepo)
- PostgreSQL 16 + Drizzle ORM
- Redis + BullMQ (jobs)
- Supabase Auth o Clerk
- Polygon.io (market data)
- DriveWealth o Alpaca Broker API
- Tigo Money / BNB QR / PyP (pagos BO)
- Sentry + PostHog + Grafana

### Infra
- MVP: Railway/Render + Supabase (~$50/mes)
- Producción: AWS ECS Fargate + RDS + ElastiCache (~$300–800/mes)
- Cloudflare CDN

### Seguridad fintech
- AES-256 reposo, TLS 1.3 tránsito
- Secretos en AWS Secrets Manager / Doppler
- Pentest anual ($3k–8k)
- SOC 2 Type I eventualmente
- Logs inmutables (hash-chain o AWS QLDB)

---

## 3. Roadmap por fases

### Fase 0 — Setup (semanas 1–3)
- Monorepo (`apps/mobile`, `apps/api`, `packages/shared`, `packages/algorithms`)
- Docker dev environment
- Diseño Figma (8 pantallas)
- Selección partner broker USA + BO
- Registro ASFI educativo

### Fase 1 — MVP simulado (semanas 4–14)
- Auth CI/pasaporte + OCR + selfie
- Onboarding + perfil de riesgo
- Portafolio simulado (Polygon delayed)
- DCA simulado
- Dashboard rendimiento
- Push recordatorios
- Backtest histórico

### Fase 2 — Alpha real (semanas 15–28)
- Contratos Agencia BO + DriveWealth/Alpaca
- KYC productivo (Sumsub $1.50/verif)
- Rampa Bs↔USD
- 20–50 usuarios invitados, límite $200/cuenta
- Reportes UIF automáticos

### Fase 3 — Beta pública (semanas 29+)
- Gamificación completa (4 modos)
- Referral
- Premium tier
- Marketing orgánico

---

## 4. Modelo de pricing

### Costos mensuales (1,000 usuarios activos, AUM $200 promedio)

| Rubro | USD/mes |
|---|---|
| Cloud (AWS) | $400 |
| Market data (Polygon pro) | $199 |
| Custodial broker ($1/cuenta) | $1,000 |
| KYC (~50 nuevos × $1.50) | $75 |
| Observability | $80 |
| Legal + compliance BO | $1,500 |
| Soporte part-time | $500 |
| Apple + Google + dominios | $30 |
| **Costos fijos** | **$3,784** |
| **Salarios (2 socios)** | **$3,000** |
| **Total** | **$6,784** |

### Streams de ingreso

| Stream | Monto | Justificación |
|---|---|---|
| Forex spread Bs→USD | 0.8% | Cocos 0.75%, Hapi ~1% |
| Management fee anual | 0.8% | Betterment 0.25%, Hapi 0.5–1% |
| Retiro | $0.99 + 0.5% | Desincentiva retiros, cubre fees |
| Premium "BolsaBO+" | Bs 39/mes | Copy-trading + IA + sin fees |

### Proyección 1,000 usuarios (8% premium, AUM $200)

- Forex: $133/mes
- Management: $133/mes
- Retiros: $200/mes
- Premium: $448/mes
- **Total**: ~$914/mes ❌ No alcanza

### Break-even realista

**6,000 usuarios activos, AUM $400 promedio** → ~$9,500/mes ✅

### Take efectivo total

**1.8% – 2.5% anual** sobre dinero del usuario. Competitivo vs Hapi (~2%), caro vs Cocos (~0.75%), justificable por costos BO.

### Margen personal

- Target: 35–45% margen operativo
- A 10,000 usuarios: ~$18k ingresos, ~$12k costos, **~$6k/mes utilidad** para 2 socios
- Horizonte: 18–36 meses de ejecución

---

## 5. Gamificación

### a) Leaderboard por alias
- Nickname + avatar al registrarse
- Ranking **solo por % rendimiento**, nunca monto absoluto
- Opt-out disponible
- Admin nunca ve match alias↔CI excepto orden UIF

### b) Ligas por tramos
- Bronce: AUM < $200
- Plata: $200–$1,000
- Oro: $1,000–$5,000
- Diamante: >$5,000
- Ascenso/descenso mensual

### c) Badges y retos individuales
- "Primer depósito", "3 meses HODL", "Diversificación 3 ETFs", "DCA 6 meses", "Resistió caída 10%"
- Retos comunitarios anónimos
- Visibles en perfil alias

### d) Copy-trading anónimo (monetizable)
- Top-traders publican estrategia (alias)
- Otros la "copian" → app replica automáticamente
- **Monetización**: +0.2% management fee sobre AUM copiado, 50/50 split
- Disclaimer: líder NO es asesor financiero licenciado

### Privacidad
- Ley 164 BO + GDPR best-practices
- Derecho a borrar cuenta; registros transaccionales retenidos 10 años (ASFI)
- Nunca mostrar: montos absolutos, ubicación, CI, email, teléfono

---

## 6. Escenarios de presupuesto

| Escenario | Presupuesto | Alcance 12 meses |
|---|---|---|
| **A. Bootstrap** | $0–5k USD | Fases 0–1 simuladas, 2–20 usuarios |
| **B. Semilla** | $20–50k | Fases 0–2, partner BO, 50–500 usuarios |
| **C. Pre-seed** | $150k+ | Fases 0–3 + equipo +2, 5k usuarios |

**Sugerencia**: Bootstrap primeros 4 meses. Si engagement real (>50% DAU/MAU), levantar semilla.

---

## 7. Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| ASFI cierra operación | Ruta B en MVP + partner licenciado antes de dinero real |
| DriveWealth rechaza contrato (Bolivia high-risk AML) | Plan B: Interactive Brokers o partner BO con valores extranjeros |
| Devaluación Bs | Fondos en USD en custodio USA, conversión solo al retirar |
| Hackeo | Pentest + 2FA + cold wallet + seguro cyber |
| Fuga de socio | Acuerdo con vesting 4 años, cliff 1 año |
| Queja UIF por lavado | Límites: máx $5k/mes, reportes automáticos, KYC enhanced >$1k |

---

## 8. Verificación Fase 1 (MVP simulado)

1. App instalada en iOS + Android del equipo (Expo Go / TestFlight)
2. Onboarding con CI escaneado — OCR extrae datos correctamente
3. DCA simulado Bs 100 semanal en 60% VOO / 30% QQQ / 10% GLD × 4 semanas
4. Bajada forzada de 10% — UI muestra pérdida en rojo
5. Leaderboard con 2 usuarios % distintos — ranking correcto
6. Badges "primer depósito" y "DCA 3 semanas" aparecen
7. Copy-trading simulado: B copia a A, aporte replica distribución
8. Tests unitarios >80% cobertura en `packages/algorithms/*`
9. `npm audit` + Semgrep + gitleaks limpios
10. Review legal de términos, privacidad, disclaimer
