# 🏗 ARCHITECTURE.md

> Decisiones técnicas y arquitectura del sistema
> **Actualizado**: 17 Agosto 2025

## Stack Decisiones

### ¿Por qué React Native Web?
- **Un código** para PWA y apps nativas
- **Deploy simple** en Vercel inicialmente
- **Migración fácil** a nativo cuando sea necesario
- **Sin fricción** de app stores para MVP

### ¿Por qué Supabase?
- **Backend completo** sin configurar servidores
- **RLS nativo** perfecto para multi-tenant
- **Realtime** incluido para notificaciones
- **Open source** sin vendor lock-in
- **PostgreSQL** base relacional real

### ¿Por qué Vercel?
- **Optimizado** para Next.js y React
- **Preview deployments** automáticos
- **Edge functions** si necesitamos
- **Escalado automático** sin configurar

## Multi-Tenancy

```
Organization ID en cada tabla
    ↓
Row Level Security (RLS)
    ↓
Aislamiento completo por colegio
```

## Autenticación

```
Supabase Auth
    ├── Magic Link (email)
    ├── OTP (SMS opcional)
    └── Roles: super_admin | school_admin | teacher | parent
```

## Data Flow

```
Usuario → PWA → Supabase → PostgreSQL
             ↓
         Realtime → Push Notifications
```

## Deployment

```
GitHub → Vercel → Production
    ↓
Preview Branch → Staging
```

## Escalabilidad

| Usuarios | Infraestructura | Costo/mes |
|----------|----------------|-----------|
| 0-1K     | Vercel Hobby + Supabase Free | $0 |
| 1K-10K   | Vercel Pro + Supabase Pro | $45 |
| 10K-50K  | Vercel Pro + Supabase Team | $150 |
| 50K+     | Vercel Enterprise + Supabase Enterprise | Custom |

## Seguridad

- **HTTPS** everywhere
- **JWT** tokens con refresh
- **RLS** por organization_id
- **Sanitización** de inputs
- **Rate limiting** en API
- **2FA** opcional para admins

## Monitoreo

- **Vercel Analytics** - Performance web
- **Supabase Dashboard** - DB queries
- **Sentry** - Error tracking (opcional)
- **LogRocket** - Session replay (opcional)

## Tech Debt Aceptable

- Empezar con PWA sin app nativa
- No optimización prematura
- Sin microservicios inicialmente
- Cache básico con React Query
- i18n solo español al inicio
