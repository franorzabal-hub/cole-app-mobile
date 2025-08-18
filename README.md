# 📱 Cole App Mobile - App para Padres

Aplicación móvil React Native para padres de familia.

![Status](https://img.shields.io/badge/Status-Producción-green)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![React Native](https://img.shields.io/badge/React%20Native-0.79.5-green)
![Expo](https://img.shields.io/badge/Expo-SDK%2053-purple)

## 🚀 Estado del Proyecto

- **Versión**: 1.0.0 (Backend Conectado)
- **Stack**: React Native Web + Expo SDK 53 + TypeScript + Supabase
- **Deploy**: Vercel con auto-deploy desde GitHub
- **Repositorio**: [github.com/franorzabal-hub/Cole-App](https://github.com/franorzabal-hub/Cole-App)

## 🚀 Features Implementadas

### ✅ Frontend Completo
- **PWA Responsive** - Funciona en web y móvil
- **Navegación iOS nativa** - Diseño siguiendo Human Interface Guidelines
- **Dashboard interactivo** - Métricas y resumen de actividades
- **Sistema de badges** - Contadores en tiempo real para notificaciones
- **5 módulos principales**: Novedades, Eventos, Mensajes, Salidas, Boletines

### ✅ Backend Real con Supabase
- **Base de datos PostgreSQL** - Schema completo multi-tenant
- **Autenticación** - Login/logout con sesiones persistentes
- **Row Level Security** - Aislamiento por organización
- **Storage** - Para PDFs y attachments
- **Tiempo real** - Suscripciones a cambios de datos

### ✅ Funcionalidades Core
- **Novedades**: Filtros por sin leer/todas/por hijo, búsqueda, vista completa
- **Eventos**: Calendario, confirmación de asistencia, detalles
- **Mensajes**: Inbox con tipos, filtros, chat individual
- **Salidas**: Formulario de cambios de salida, autorizaciones
- **Boletines**: PDFs descargables, filtros por tipo/período

## 🛠 Stack Tecnológico

- **Frontend**: React Native Web + Expo SDK 53
- **Backend**: Supabase (PostgreSQL + Auth + Storage + Realtime)
- **Hosting**: Vercel (auto-deploy desde GitHub)
- **State Management**: React Query + Context API
- **Styling**: Custom iOS design system
- **TypeScript**: 100% tipado

## 🛠️ Instalación

### Prerequisitos
- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- EAS CLI (`npm install -g eas-cli`)
- iOS: Xcode 14+ (solo Mac)
- Android: Android Studio

### Desarrollo Local

```bash
# Clonar repositorio
git clone https://github.com/franorzabal-hub/Cole-App.git
cd Cole-App

# Instalar dependencias
npm install --legacy-peer-deps

# Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus credenciales de Supabase

# Iniciar Expo
npm start

# Plataformas específicas
npm run ios      # Simulador iOS
npm run android  # Emulador Android
npm run web      # Desarrollo web
```

### Deploy en Vercel

```bash
# Build para web
npm run build:web

# El deploy se hace automáticamente al hacer push a GitHub
git push origin main
```

## 📂 Estructura del Proyecto

```
Cole-App/
├── src/
│   ├── screens/          # Pantallas de la app
│   │   ├── NovedadesEventosScreen.tsx
│   │   ├── MessagesScreen.tsx
│   │   ├── PickupScreen.tsx
│   │   ├── ReportsScreen.tsx
│   │   └── ConfiguracionScreen.tsx
│   ├── navigation/       # Configuración de navegación
│   ├── components/       # Componentes reutilizables
│   │   └── AppLayout.tsx # Layout con header/footer fijos
│   └── utils/           # Utilidades y datos mock
├── assets/              # Imágenes y recursos
├── app.json            # Configuración de Expo
├── eas.json           # Configuración de EAS Build (próximo)
└── DATABASE.md        # Esquema de base de datos
```

## 📱 Compilación Nativa

### Configuración de EAS Build

```bash
# Instalar EAS CLI
npm install -g eas-cli

# Login en Expo
eas login

# Configurar proyecto
eas build:configure

# Build de desarrollo
eas build --profile development --platform ios
eas build --profile development --platform android

# Build de producción
eas build --profile production --platform all
```

## 🧪 Testing en Dispositivos

### iOS (TestFlight)
1. Build con perfil de producción
2. Subir a App Store Connect
3. Distribuir via TestFlight

### Android
1. Build APK o AAB
2. Distribuir via Google Play Console
3. O instalación directa del APK

## 🔧 Scripts Disponibles

```bash
npm start           # Iniciar Expo Dev Server
npm run ios        # Abrir en simulador iOS
npm run android    # Abrir en emulador Android
npm run web        # Abrir en navegador web
npm run build:web  # Construir versión web para producción
npm run prebuild   # Generar proyectos nativos
npm run lint       # Ejecutar ESLint
npm run type-check # Verificar tipos TypeScript
```

## 🚧 Próximos Pasos

### Fase 1: App Móvil ✅ COMPLETADO
- [x] Migración de web a nativo
- [x] Layout con header/footer fijos
- [x] Navegación con tabs
- [x] Integración con backend real (Supabase)
- [x] Sistema de autenticación
- [x] Sistema de badges con contadores
- [x] Deploy web con Vercel

### Fase 2: Backend & API ✅ COMPLETADO
- [x] Base de datos PostgreSQL con Supabase
- [x] Row Level Security multi-tenant
- [x] API REST endpoints automáticos
- [x] Sistema de auth con Supabase Auth
- [x] Storage para archivos y PDFs

### Fase 3: Panel Admin Web ✅ COMPLETADO
- [x] Proyecto Next.js separado (cole-admin)
- [x] Dashboard para colegios
- [x] Gestión de contenido (CRUD completo)
- [x] Analytics y reportes básicos
- [x] Deploy automático con Vercel

### Próximas mejoras
- [ ] Notificaciones push
- [ ] Chat en tiempo real
- [ ] Integración con calendarios externos
- [ ] App nativa con EAS Build

## 🤝 Contribuir

1. Fork el proyecto
2. Crea tu feature branch (`git checkout -b feature/NuevaCaracteristica`)
3. Commit tus cambios (`git commit -m 'Add: Nueva característica'`)
4. Push al branch (`git push origin feature/NuevaCaracteristica`)
5. Abre un Pull Request

## 📄 Licencia

Proyecto privado - Todos los derechos reservados

## 👨‍💻 Autor

**Francisco Orzabal**
- GitHub: [@franorzabal-hub](https://github.com/franorzabal-hub)
- Empresa: Cloudgaia

---

Desarrollado con ❤️ usando React Native y Expo