# Database Documentation - Cole App

## 📊 Overview

Este documento describe en detalle el modelo de datos de Cole App, incluyendo todas las tablas, relaciones, índices y consideraciones de performance.

## 🗄️ Database Engine

- **Engine**: PostgreSQL 15+
- **Hosting**: AWS RDS Aurora Serverless v2
- **ORM**: Prisma
- **Cache**: Redis (AWS ElastiCache)

## 📐 Entity Relationship Diagram

```mermaid
erDiagram
    SCHOOLS ||--o{ CAMPUSES : has
    SCHOOLS ||--o{ STUDENTS : enrolls
    USERS ||--o{ PARENT_STUDENTS : has_role
    STUDENTS ||--o{ PARENT_STUDENTS : has_parents
    STUDENTS ||--o{ STUDENT_ENROLLMENTS : enrolled_in
    CLASSES ||--o{ STUDENT_ENROLLMENTS : contains
    GRADES ||--o{ CLASSES : has_sections
    CAMPUSES ||--o{ CLASSES : hosts
    TEACHERS ||--o{ TEACHER_ASSIGNMENTS : assigned_to
    CLASSES ||--o{ TEACHER_ASSIGNMENTS : has_teachers
    SUBJECTS ||--o{ TEACHER_ASSIGNMENTS : teaches
```

## 📋 Tables Overview

Total de tablas: **23**

### Core Tables (6)
1. `schools` - Instituciones educativas
2. `campuses` - Sedes de cada colegio
3. `users` - Todos los usuarios del sistema
4. `students` - Información de estudiantes
5. `grades` - Grados académicos
6. `classes` - Secciones/divisiones

### Relationship Tables (5)
7. `parent_students` - Relación padres-hijos
8. `student_enrollments` - Inscripciones por año
9. `teacher_assignments` - Asignación profesor-clase
10. `teacher_qualifications` - Certificaciones
11. `event_targets` - Audiencia de eventos

### Communication Tables (6)
12. `messages` - Sistema de mensajería
13. `message_reads` - Tracking de lectura
14. `notifications` - Notificaciones push/email
15. `announcements` - Novedades generales
16. `events` - Eventos escolares
17. `event_confirmations` - RSVPs

### Academic Tables (6)
18. `subjects` - Materias/asignaturas
19. `reports` - Boletines e informes
20. `pickup_changes` - Autorizaciones
21. `event_specific_students` - Estudiantes específicos
22. `event_targets` - Targets de eventos
23. `attendance` - Asistencia (futuro)

## 🔗 Key Relationships

### Parent-Student-Class Flow
```sql
users (parent) 
  → parent_students 
    → students 
      → student_enrollments 
        → classes 
          → grades
```

### Teacher Assignment Flow
```sql
users (teacher)
  → teacher_assignments
    → classes
    → subjects (optional)
```

### Message Context Flow
```sql
messages
  → sender (users)
  → class (classes)
  → subject (subjects)
  → message_reads
    → user
    → student (context)
```

## 🎯 Indexes Strategy

### Primary Indexes
- All primary keys use UUID with B-tree index
- Automatic indexing on foreign keys

### Custom Indexes for Performance
```sql
-- High-frequency queries
CREATE INDEX idx_events_school_date ON events(school_id, start_datetime);
CREATE INDEX idx_messages_recipient ON messages(recipient_id, created_at);
CREATE INDEX idx_notifications_user ON notifications(user_id, is_read, created_at);

-- Filtered indexes for active records
CREATE INDEX idx_student_enrollments_active 
  ON student_enrollments(student_id, academic_year) 
  WHERE status = 'active';

CREATE INDEX idx_teacher_assignments_active 
  ON teacher_assignments(teacher_id, class_id) 
  WHERE end_date IS NULL OR end_date > CURRENT_DATE;
```

## 🔄 Migration Strategy

### Initial Setup
```bash
# Generate Prisma client
npx prisma generate

# Create migration
npx prisma migrate dev --name init

# Apply to production
npx prisma migrate deploy
```

### Adding New Tables
```bash
# Edit schema.prisma
# Then create migration
npx prisma migrate dev --name add_table_name

# Review SQL before applying to production
npx prisma migrate deploy --dry-run
```

## 💾 Backup & Recovery

### Automated Backups
- **Frequency**: Daily at 2 AM UTC
- **Retention**: 30 days
- **Type**: Automated snapshots via AWS RDS

### Point-in-Time Recovery
- **Window**: Up to 5 minutes ago
- **RPO**: 5 minutes
- **RTO**: < 30 minutes

### Manual Backup Commands
```bash
# Backup
pg_dump $DATABASE_URL > backup_$(date +%Y%m%d_%H%M%S).sql

# Restore
psql $DATABASE_URL < backup_file.sql
```

## 🚀 Performance Considerations

### Query Optimization
1. **Use indexes** for all foreign keys
2. **Partial indexes** for filtered queries
3. **JSONB indexes** for JSON fields
4. **Composite indexes** for multi-column queries

### Connection Pooling
```javascript
// Prisma configuration
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
  connection_limit = 10
}
```

### Caching Strategy
- **Redis** for session data
- **Query caching** for static data
- **TTL**: 1 hour for most cached data

## 🔐 Security

### Data Encryption
- **At rest**: AWS KMS encryption
- **In transit**: TLS 1.3
- **Sensitive fields**: Additional application-level encryption

### Access Control
- **Row Level Security** (RLS) for multi-tenant isolation
- **Column-level permissions** for sensitive data
- **Audit logging** for all data modifications

## 📈 Scaling Considerations

### Horizontal Scaling
- **Read replicas** for read-heavy workloads
- **Connection pooling** with PgBouncer
- **Sharding strategy** for 100K+ users

### Vertical Scaling
- **Current**: db.t3.medium (2 vCPU, 4 GB RAM)
- **Next tier**: db.r5.large (2 vCPU, 16 GB RAM)
- **Auto-scaling** enabled for Aurora Serverless

## 🔍 Monitoring

### Key Metrics
- Query response time (P95 < 100ms)
- Connection pool usage (< 80%)
- Storage usage (alert at 80%)
- Replication lag (< 1 second)

### Tools
- AWS CloudWatch for metrics
- Prisma Metrics for ORM monitoring
- pg_stat_statements for query analysis

## 📚 Related Documentation

- [Architecture Overview](./ARCHITECTURE.md)
- [API Documentation](./API.md)
- [SQL Queries Examples](./queries/examples.sql)
- [Prisma Schema](../../prisma/schema.prisma)

## 🔄 Version History

| Version | Date | Changes |
|---------|------|---------|
| 2.0 | 2025-08-10 | Added teacher assignments and enrollments |
| 1.0 | 2025-08-01 | Initial schema design |

---

*Last Updated: August 10, 2025*
