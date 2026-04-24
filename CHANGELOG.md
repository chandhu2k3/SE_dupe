# Changelog

## v1.0.0 (2026-04-24)
### Features
- User registration and JWT authentication with role-based access
- School CRUD with multi-tenant data isolation
- Classroom management scoped to school
- Teacher and student profile management
- Announcement broadcasting with role-based targeting
- Full-text search across users, schools, and announcements
- Redis caching for school queries
- Role-specific dashboards (Super Admin, Admin, Teacher, Student)
- Docker Compose setup for local development

### Security
- Stateless JWT sessions with HS256 signing
- CORS configuration for frontend integration
- Role-based endpoint protection with Spring Security

### Infrastructure
- PostgreSQL 16 with Flyway migrations
- Redis 7 for caching
- Multi-stage Docker builds for backend and frontend
