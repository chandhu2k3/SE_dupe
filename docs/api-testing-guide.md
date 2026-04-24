# API Testing Guide

## Authentication

### Login
curl -X POST http://localhost:8080/api/v1/auth/login -H "Content-Type: application/json" -d '{"email": "admin@msmp.com", "password": "admin123"}'

### Register User (requires auth)
curl -X POST http://localhost:8080/api/v1/auth/register -H "Content-Type: application/json" -H "Authorization: Bearer <token>" -d '{"email": "user@test.com", "password": "Test1234", "firstName": "John", "lastName": "Doe", "role": "TEACHER"}'

## Schools
curl http://localhost:8080/api/v1/schools -H "Authorization: Bearer <token>"

## Search
curl "http://localhost:8080/api/v1/search?query=john&type=user" -H "Authorization: Bearer <token>"
