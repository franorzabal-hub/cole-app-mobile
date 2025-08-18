# 🤖 CLAUDE.md - Contexto para IA

> **Propósito**: Punto de entrada para Claude/Copilot. Referencias rápidas al proyecto.
> **Actualizado**: 17 Agosto 2025

## 📌 Proyecto

**Cole App** - Aplicación móvil nativa para comunicación escolar entre colegios y familias.

## 🎯 Estado Actual

- **Fase**: App móvil nativa en desarrollo
- **Pivot Reciente**: De PWA (React Native Web) a App Nativa (React Native + Expo)
- **Arquitectura**: Separación clara entre app móvil, admin web y backend

## 🏗 Nueva Arquitectura

### Componentes Separados:
1. **App Móvil** (Este repo)
   - React Native + Expo SDK 51
   - Apps nativas iOS/Android para padres
   - Navegación con tabs en footer

2. **Admin Web** (Próximo)
   - Next.js en Vercel
   - Panel para administración de colegios
   - Gestión de contenido

3. **Backend/API** (Próximo)
   - Vercel Functions/Edge
   - API REST compartida
   - Supabase para DB y Auth

## 🛠 Stack Actual

- **Framework**: React Native 0.74.5
- **Plataforma**: Expo SDK 51
- **Navegación**: React Navigation 6 (Stack + Tabs)
- **Estado**: Context API (migrar a Zustand/Redux próximamente)
- **Estilos**: StyleSheet nativo
- **Build**: EAS Build (próximo)

## 📁 Estructura

```
cole-app/
├── src/
│   ├── components/
│   │   └── AppLayout.tsx    # Layout con header/footer fijos
│   ├── screens/
│   │   ├── NovedadesEventosScreen.tsx  # Pantalla combinada con tabs
│   │   ├── MessagesScreen.tsx          # Estilo WhatsApp
│   │   ├── PickupScreen.tsx
│   │   ├── ReportsScreen.tsx
│   │   └── ConfiguracionScreen.tsx
│   ├── navigation/
│   │   └── DrawerNavigator.tsx  # Stack Navigator (no drawer)
│   └── utils/
│       └── mockData.ts          # Datos de prueba
├── assets/                      # Iconos y recursos
├── app.json                     # Config Expo para nativo
└── package.json                 # Sin dependencias web
```

## 📱 Features Implementadas

- ✅ Header de dos niveles (selector hijos + título sección)
- ✅ Footer con 5 tabs de navegación
- ✅ Novedades y Eventos combinados con tabs internos
- ✅ Mensajes estilo WhatsApp
- ✅ Layout fijo para header/footer en iOS/Android
- ✅ Selector dropdown de hijos (no modal)

## 🚀 Comandos

```bash
# Desarrollo
npm start          # Expo Dev Server
npm run ios       # Simulador iOS
npm run android   # Emulador Android

# Builds nativos (próximo)
npm run prebuild          # Generar proyectos nativos
npm run build:ios        # EAS Build iOS
npm run build:android    # EAS Build Android

# Calidad
npm run lint
npm run type-check
```

## 🔑 Decisiones Técnicas

1. **No más web**: Removimos React Native Web, Vercel config, scripts de build web
2. **Layout nativo**: Flex layout en lugar de position absolute para mejor compatibilidad
3. **SafeAreaView**: Manejado en AppLayout, no en pantallas individuales
4. **Navegación simple**: Stack Navigator sin drawer, tabs en footer
5. **Bundle IDs**: 
   - iOS: `com.coleapp.mobile`
   - Android: `com.coleapp.mobile`

## 📝 TODOs Prioritarios

1. [ ] Configurar EAS Build
2. [ ] Crear eas.json con perfiles de build
3. [ ] Implementar autenticación con Supabase
4. [ ] Conectar con API real (cuando exista)
5. [ ] Agregar notificaciones push
6. [ ] Testing en dispositivos reales

## ⚠️ Importante

- **NO agregar** dependencias web (react-native-web, webpack, etc.)
- **NO crear** archivos de configuración web (vercel.json, etc.)
- **Mantener** separación clara entre app móvil y futuros proyectos web
- **Usar** componentes nativos, no web views

## 💰 Modelo de Negocio

- **Free**: Hasta 50 familias
- **Pro**: $99/mes (hasta 500)
- **Enterprise**: Custom (+500)

## 🔗 Enlaces

- **Repo**: github.com/franorzabal-hub/Cole-App
- **Docs Expo**: docs.expo.dev
- **EAS Build**: docs.expo.dev/build/introduction
- **DATABASE.md**: Esquema completo PostgreSQL

## 💡 Tips para IA

- Este es un proyecto **móvil nativo**, no PWA
- Usa patrones de React Native, no React web
- Los estilos deben ser optimizados para móvil
- Considera iOS y Android en cada decisión
- El header y footer deben permanecer fijos siempre

---

Última actualización por Francisco Orzabal