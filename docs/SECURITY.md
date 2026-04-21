# Security — BolsaBO

> Controles de seguridad mínimos para una fintech. Actualizar con cada hallazgo de auditoría o incidente.

## Principios

1. **Defense in depth** — múltiples capas
2. **Least privilege** — el mínimo acceso necesario
3. **Zero trust** — verificar siempre, nunca asumir
4. **Nunca floats para dinero** — `bigint` o `Decimal` siempre
5. **Logs inmutables** de cada transacción

## Identidad y acceso

- **Auth**: JWT con rotación + refresh tokens cortos (15 min access, 7d refresh)
- **MFA**: obligatorio en login + aprobación de retiros
- **Biometría**: FaceID/Huella para operaciones críticas en mobile
- **Rate limiting**: 100 req/min por IP, 10 intentos de login/hora por cuenta
- **Sesiones**: invalidar todas las sesiones al cambiar contraseña

## Datos sensibles

| Dato | Almacenamiento | Cifrado |
|---|---|---|
| Contraseñas | `argon2id` hash + salt | — (hashed) |
| JWT secret | AWS Secrets Manager | — |
| Números CI/pasaporte | Postgres + column encryption | AES-256 |
| Datos KYC (selfies, docs) | S3 con SSE-KMS | AES-256 + key rotation |
| Credenciales broker | Secrets Manager | AES-256 |
| Logs de transacciones | Hash-chain (append-only) | HMAC-SHA256 |

**Nunca en el repo**:
- Secretos, API keys, certificados
- PII (información personalmente identificable)
- Datos reales de usuarios en seeds

## Red

- **TLS 1.3** obligatorio en todos los endpoints
- **HSTS** + preload
- **CORS** restrictivo (solo dominios propios)
- **CSP** estricto en web (cuando exista)
- **WAF** (Cloudflare) en prod
- **VPC privada** para DB y Redis — no expuestos al internet

## Dependencias

- `pnpm audit` en cada CI
- `npm-check-updates` mensual
- Dependabot activo
- `semgrep` con rules owasp-top-10
- `gitleaks` pre-commit hook
- SBOM generado en cada build

## Código

- **TypeScript strict** — `noUncheckedIndexedAccess`, `strict: true`
- **Validación en boundary**: Zod schemas en cada endpoint
- **Parametrized queries only** — Drizzle previene SQL injection
- **No `eval`, no `Function()`** — ESLint rule
- **Immutabilidad** preferida
- **Error handling**: nunca exponer stack traces al cliente

## Dinero

- **bigint o Decimal** siempre — nunca `number`/`float`
- **Idempotencia** en operaciones financieras (idempotency key header)
- **Eventually consistent** solo donde NO hay dinero; consistente fuerte en transacciones
- **Reconciliación diaria** con broker
- **Límites duros**:
  - Depósito máximo: $5,000 USD/mes sin KYC enhanced
  - Retiro máximo: $1,000 USD/24h
  - Cooldown de 48h en cambios de cuenta bancaria

## Antilavado (AML)

- **Monitoreo**: transacciones en tiempo real con reglas configurables
- **Umbrales**:
  - Depósitos consolidados >$10k USD/30d → revisión manual
  - Múltiples cuentas mismo dispositivo → alerta
  - Patrones estructurados (ej: 9 depósitos de $999) → alerta
- **Lista PEP y sanciones**: screening en cada onboarding (proveedor: ComplyAdvantage, Sumsub)
- **ROS** (Reportes de Operaciones Sospechosas) automatizados a UIF

## Ambiente de desarrollo

- Secretos dev en `.env` local, **nunca** comiteado
- Datos de testing sintéticos, nunca copias de prod
- DB de dev no accesible desde internet
- `docker-compose.yml` usa `localhost` bindings

## Logging y monitoreo

- **Structured logging** (JSON) con pino
- **PII scrubbing** en logs: nunca emails completos, nunca CI, nunca tokens
- **Audit log**: toda acción sobre dinero, KYC, permisos → tabla inmutable
- **Sentry**: errores de producción con alertas
- **PostHog**: producto (sin PII)
- **Alertas 24/7** para: errores 5xx >1%, latencia p99 >2s, DB connection pool exhausted

## Incident response

1. **Detección** — alerta o reporte
2. **Contención** — aislar el sistema afectado
3. **Comunicación** — notificar a afectados en 72h (Ley 164)
4. **Remediación** — parchar
5. **Post-mortem** — sin señalar culpables, solo sistema
6. **Reporte** — UIF + ASFI si aplica

## Auditoría externa

- **Anual**: pentest completo ($3k–8k USD)
- **Cambios mayores**: pentest focalizado
- **Pre-Serie A**: SOC 2 Type I o ISO 27001

## Checklist de release a producción

- [ ] `pnpm audit` sin vulnerabilidades high/critical
- [ ] `semgrep` sin findings críticos
- [ ] `gitleaks` sin secretos
- [ ] Tests passing (>80% coverage en packages/algorithms)
- [ ] Migraciones DB probadas en staging
- [ ] Variables de entorno actualizadas
- [ ] Runbook de rollback documentado
- [ ] Alertas configuradas
- [ ] Logs verificados (sin PII leak)
- [ ] Aprobación de al menos 1 socio

## Contactos de emergencia

- Soporte AWS: cuenta Business Support
- Soporte custodio broker: contacto 24/7
- Abogado BO: (pendiente)
- CERT.bo: incidentes de ciberseguridad
