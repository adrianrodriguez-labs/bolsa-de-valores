# Modelo de Pricing — BolsaBO

> Detalle del modelo de negocio. Actualizar cuando cambien proveedores o volumen.

## Filosofía

- **Transparencia**: mostrar todos los fees en el UI antes de cada operación
- **Invisible donde se pueda**: spread forex se incluye en tasa mostrada
- **Alineado con el usuario**: retiros desincentivados, tenencia a largo plazo premiada
- **Freemium**: features básicos gratis, avanzados en Premium

## Costos operativos (base 1,000 usuarios activos)

Supuesto: AUM promedio $200 USD/usuario → AUM total $200,000.

| Rubro | USD/mes | Notas |
|---|---|---|
| Cloud (AWS ECS + RDS + ElastiCache) | $400 | Con reserved instances |
| Market data (Polygon Stocks Advanced) | $199 | Realtime + unlimited queries |
| Custodial broker fees | $1,000 | DriveWealth: ~$1/cuenta/mes |
| KYC (Sumsub) | $75 | 50 verificaciones nuevas × $1.50 |
| Observability (Sentry + PostHog) | $80 | Plan team |
| Legal + compliance BO | $1,500 | Abogado + contador part-time |
| Soporte cliente | $500 | 1 persona part-time |
| Apple + Google Dev + dominios | $30 | |
| Email transaccional (Resend) | $20 | |
| **Subtotal operaciones** | **$3,804** | |
| Salarios 2 socios (modesto) | $3,000 | $1,500 c/u |
| **Total mensual** | **$6,804** | |

## Streams de ingreso

### 1. Forex spread — 0.8% en conversión Bs → USD

**Cómo funciona**: al depositar Bs, la app convierte a USD al tipo de cambio oficial BOB→USD + 0.8% de spread. Invisible para el usuario; se cobra al momento del depósito.

**Ingreso esperado por vuelta**: $200k × 0.8% = $1,600 por ciclo completo. En un año con baja rotación (1 vuelta), eso es $1,600 anuales ÷ 12 = **$133/mes**.

### 2. Management fee anual — 0.8% sobre AUM

**Cómo funciona**: cobro prorrateado diariamente sobre el valor promedio del portafolio. Se debita del cash del usuario al final del mes.

**Ingreso**: $200k × 0.8% ÷ 12 = **$133/mes**.

**Benchmark**:
- Betterment: 0.25%
- Wealthfront: 0.25%
- Hapi: 0.5–1%
- Cocos Capital: 0%
- Robinhood: 0%

Nuestro 0.8% es agresivo pero justificado por: costos BO, rebalanceo automático, recomendaciones IA, fraccional shares, soporte en español.

### 3. Retiro — $0.99 + 0.5% del monto

**Por qué cobrar retiro**: cubre el fee que nos cobra el broker USA + conversión USD→BOB + alianza bancaria.

**Ingreso**: ~100 retiros/mes × $1.99 promedio = **$200/mes**.

### 4. Premium "BolsaBO+" — Bs 39/mes ($5.60)

**Qué incluye**:
- Copy-trading (seguir hasta 3 traders)
- Recomendaciones IA personalizadas (análisis del portafolio)
- Rebalanceo automático diario (free = mensual)
- Sin fee de retiro
- Acceso a ligas Oro y Diamante
- Insights históricos + exportación PDF
- Soporte prioritario

**Conversión esperada**: 8% de usuarios activos → 80 premium × $5.60 = **$448/mes**.

### 5. Copy-trading fee — 0.2% extra sobre AUM copiado

**Split**: 50% al trader líder, 50% a BolsaBO.

**Potencial** (cuando escale): 10% del AUM copiado × 0.2% ÷ 12 × 50% split = aporte marginal pero excelente para retención.

## Resumen por escenario

### Escenario actual: 1,000 usuarios, $200 AUM promedio

| Stream | USD/mes |
|---|---|
| Forex spread | $133 |
| Management fee | $133 |
| Retiros | $200 |
| Premium | $448 |
| **Total** | **$914** |

**Déficit**: $914 - $6,804 = **-$5,890/mes** ❌

### Escenario break-even: 6,000 usuarios, $400 AUM promedio

| Stream | USD/mes |
|---|---|
| Forex spread | $1,600 |
| Management fee | $1,600 |
| Retiros | $1,200 |
| Premium (8% × 480 users × $5.60) | $2,688 |
| Copy-trading (marginal) | $500 |
| **Total** | **$7,588** |

Con costos escalando a ~$7,500/mes → **break-even** ✅

### Escenario crecimiento: 10,000 usuarios, $500 AUM

| Stream | USD/mes |
|---|---|
| Forex spread | $3,333 |
| Management fee | $3,333 |
| Retiros | $2,000 |
| Premium (10% conversion) | $5,600 |
| Copy-trading | $1,500 |
| **Total ingresos** | **$15,766** |
| Costos estimados | $9,500 |
| **Utilidad operativa** | **$6,266** |
| Margen | **~40%** |

## Take total del usuario

Un usuario promedio que deposita $100/mes, mantiene 12 meses, y retira al final:

- Forex entrada: $100 × 0.8% = $0.80 × 12 = **$9.60**
- Management 1 año AUM promedio $600: $600 × 0.8% = **$4.80**
- Retiro final $1,200: $0.99 + 0.5% = **$7.00**
- **Total en fees**: ~$21.40 sobre ~$1,200 movidos = **1.78% anual efectivo**

Competitivo vs Hapi (~2%), caro vs Cocos (<1%), pero **sostenible** para Bolivia.

## Horizonte de rentabilidad

| Mes | Usuarios | AUM prom | Ingresos | Costos | Utilidad |
|---|---|---|---|---|---|
| 4 | 20 | $100 | $5 | $2,500 | -$2,495 |
| 8 | 500 | $150 | $450 | $4,800 | -$4,350 |
| 12 | 2,000 | $250 | $2,200 | $6,200 | -$4,000 |
| 18 | 5,000 | $350 | $6,500 | $8,000 | -$1,500 |
| 24 | 8,000 | $450 | $11,500 | $9,000 | +$2,500 |
| 36 | 15,000 | $600 | $22,000 | $12,000 | +$10,000 |

**Capital necesario para llegar a break-even**: ~$60k–$100k USD en runway de 18–24 meses.

## Palancas a vigilar

| Métrica | Target |
|---|---|
| CAC (costo adquisición) | <$10/usuario (orgánico) |
| LTV (valor de vida) | >$100/usuario |
| Churn mensual | <3% |
| Premium conversion | >8% |
| DAU/MAU | >40% |
| Referral rate | >15% |
