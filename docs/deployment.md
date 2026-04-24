# Deployment Guide

## Prerequisites
- Docker and Docker Compose installed
- Minimum 2GB RAM available

## Local Development
docker-compose up -d db redis
cd backend && ./mvnw spring-boot:run
cd frontend && npm run dev

## Production Deployment
docker-compose up -d --build

## Environment Variables
See .env.example for all required configuration.

## Monitoring
- Health check: GET /api/v1/health
