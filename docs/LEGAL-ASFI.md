# Legal y Compliance — ASFI + UIF Bolivia

> Resumen de obligaciones regulatorias para BolsaBO. **No reemplaza asesoría legal profesional.** Consultar con abogado especializado antes de operar con dinero real.

## Organismos relevantes

| Entidad | Rol |
|---|---|
| **ASFI** — Autoridad de Supervisión del Sistema Financiero | Licencia y supervisión de Agencias de Bolsa, SAFIs, administradoras de fondos |
| **BBV** — Bolsa Boliviana de Valores | Mercado donde operan las Agencias de Bolsa |
| **UIF** — Unidad de Investigaciones Financieras | Antilavado de dinero (Ley 262) |
| **AGETIC** | Datos personales y gobierno electrónico |

## Las 3 rutas legales

### Ruta A — Partnership con Agencia de Bolsa (recomendada para producción)

**Agencias activas con operativa en valores extranjeros (USA)**:
- **Sudaval Agencia de Bolsa S.A.**
- **BNB Valores S.A.**
- **Credibolsa S.A. Agencia de Bolsa**
- **Panamerican Securities S.A.**
- **BISA SAFI S.A.** (fondos mutuos)

**Cómo funciona**:
- Ellos tienen la licencia ASFI y la cuenta corresponsal con un broker USA
- BolsaBO es un canal digital / front-end
- Ellos ejecutan órdenes, custodian activos, emiten reportes
- Revenue share: típicamente 30–50% para la Agencia

**Pasos**:
1. Contactar comercial de 2-3 agencias
2. Presentar pitch deck + plan de negocio
3. Firmar MoU, luego contrato de corresponsalía digital
4. Integrar vía API (si tienen) o CSV batch

### Ruta B — Robo-advisor educativo (para MVP)

**Qué puedes hacer sin licencia**:
- Mostrar información de mercado
- Educar sobre inversiones
- Recomendar portafolios genéricos (no personalizados con ejecución)
- Simular DCA sin dinero real

**Qué NO puedes hacer**:
- Recibir depósitos
- Ejecutar órdenes
- Custodiar activos
- Cobrar comisión sobre performance

**Disclaimers obligatorios**:
```
BolsaBO no es una Agencia de Bolsa autorizada por ASFI.
La información presentada es educativa y no constituye
asesoría de inversión personalizada. Las inversiones tienen
riesgo de pérdida total.
```

### Ruta C — Licencia propia (largo plazo)

**Requisitos aproximados**:
- Constituir S.A. con capital mínimo (consultar ASFI — orden de $1M USD)
- Oficial de cumplimiento certificado
- Auditor externo
- Sistema de gestión de riesgo
- Tecnología aprobada
- 18–36 meses de tramitación

## UIF — Antilavado (obligatorio si tocás dinero real)

**Ley 262 / DS 910**: BolsaBO debe registrarse como **Sujeto Obligado**.

**Obligaciones**:
- KYC/CDD completo: CI/pasaporte + comprobante domicilio + origen de fondos
- Enhanced Due Diligence para PEPs (Personas Expuestas Políticamente)
- Monitoreo transaccional automatizado
- Reporte de Operaciones Sospechosas (ROS) a la UIF
- Umbrales de reporte: depósitos >$10k USD consolidados en 30 días
- Capacitación anual del equipo
- Conservar registros 10 años

## Datos personales — Ley 164 Bolivia

- Consentimiento informado explícito
- Derecho a acceso, rectificación, cancelación
- Notificación de brechas
- DPO (Data Protection Officer) recomendado

## KYC — Stack técnico sugerido

| Proveedor | Costo aprox | Cubre BO |
|---|---|---|
| **Sumsub** | $1.50/verif | Sí |
| **Didit** | 100 gratis/mes | Sí (emergente) |
| **Veriff** | $1.20/verif | Sí |
| **MLKit + liveness propio** | Infra | DIY, más barato pero mayor riesgo |

## Plan legal de BolsaBO

| Fase | Ruta | Licencia requerida |
|---|---|---|
| MVP simulado (1–4 meses) | B | Ninguna, solo disclaimers |
| Alpha cerrado (5–8 meses) | A | Contrato con Agencia + registro UIF |
| Beta público (9+ meses) | A reforzado | Auditoría + compliance formal |
| Año 2–3 (si escala) | Evaluar C | Licencia propia ASFI |

## Checklist antes de tocar dinero real

- [ ] Contrato firmado con Agencia de Bolsa
- [ ] Contrato firmado con broker-dealer USA (vía la Agencia)
- [ ] Registro UIF como Sujeto Obligado
- [ ] Oficial de cumplimiento designado (puede ser part-time externo)
- [ ] KYC productivo integrado (Sumsub/Didit/Veriff)
- [ ] Términos y condiciones revisados por abogado BO
- [ ] Política de privacidad Ley 164-compliant
- [ ] Disclaimer de riesgos en onboarding
- [ ] Límites de operación configurados
- [ ] Alertas automáticas de transacciones sospechosas
- [ ] Backup cifrado fuera de sede
- [ ] Pentest mínimo aprobado
