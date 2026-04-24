.PHONY: dev build test clean

dev:
	docker-compose up -d db redis
	cd backend && ./mvnw spring-boot:run &
	cd frontend && npm run dev

build:
	docker-compose build

test:
	cd backend && ./mvnw test
	cd frontend && npm test

clean:
	docker-compose down -v
	cd backend && ./mvnw clean
	rm -rf frontend/.next
