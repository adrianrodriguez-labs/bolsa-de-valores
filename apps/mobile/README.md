# @bolsabo/mobile

App móvil iOS + Android con React Native + Expo.

## Setup inicial (una sola vez)

Desde la raíz del monorepo:

```bash
# Desde PROYECTO DE GESTION DE BOLSA DE VALORES/
pnpm dlx create-expo-app@latest apps/mobile --template blank-typescript --no-install

# Luego desde el monorepo root:
pnpm install
```

## Desarrollo

```bash
cd apps/mobile
pnpm dev           # inicia Expo dev server
pnpm ios           # abre simulador iOS (macOS only)
pnpm android       # abre emulador Android
```

Escaneá el QR con **Expo Go** (App Store / Play Store) para probar en tu celular.

## Variables de entorno

Conectarse a la API local corriendo en Docker:

```
EXPO_PUBLIC_API_URL=http://<tu-ip-local>:3000
```

> ⚠️ No uses `localhost` en el celular físico — usá tu IP LAN (ej: `192.168.1.42`).

## Stack

- Expo SDK 51+ con TypeScript
- expo-router (navegación file-based)
- Tamagui o NativeWind (a decidir)
- Zustand + TanStack Query
- Victory Native XL (gráficos)
- expo-local-authentication (biometría)

## Estructura propuesta

```
apps/mobile/
├── app/                    # rutas expo-router
│   ├── (auth)/            # flujo de login/onboarding
│   ├── (tabs)/            # navegación principal
│   │   ├── index.tsx      # portafolio
│   │   ├── league.tsx     # leaderboard
│   │   └── profile.tsx    # perfil
│   └── _layout.tsx
├── components/
├── services/              # cliente API
├── hooks/
└── app.json
```
