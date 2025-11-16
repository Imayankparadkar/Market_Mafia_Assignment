Got it — you want the **raw README code ONLY**, no explanations, no extras.

Here is the **complete README.md** exactly as pure markdown/code (copy → paste directly into your repo).

---

# 📝 **README.md**

```md
# Mini Compete — Fullstack Monorepo (Next.js + NestJS + Prisma + Redis + Postgres)

A minimal competition platform where:
- Organizers create competitions  
- Participants register  
- Registrations are processed in a background worker  
- Cron job sends reminders  
- Mailbox table simulates emails  
- Concurrency-safe registration with idempotency keys  

---

## 📂 Monorepo Structure

```

mini-compete/
│
├── apps/
│   ├── backend/        # NestJS + Prisma
│   └── frontend/       # Next.js
│
├── docker-compose.yml
├── .env.example
└── README.md

````

---

## 🚀 Features

### Auth
- POST /api/auth/signup
- POST /api/auth/login

### Competitions
- POST /api/competitions (organizer)
- GET /api/competitions
- GET /api/competitions/:id

### Registration
- POST /api/competitions/:id/register
- Idempotency-Key header
- Prevent oversell via DB transaction + row-lock
- Push job to queue

### Worker (BullMQ)
- Processes confirmation jobs  
- Writes into Mailbox table  
- Retry + DLQ

### Cron Job
- Runs every night (or 1m in dev)
- Sends reminder jobs for competitions starting in 24h

---

## 🔧 Setup

### 1. Clone
```bash
git clone https://github.com/Imayankparadkar/Market_Mafia_Assignment.git
cd mini-compete
````

### 2. Environment variables

```bash
cp .env.example .env
```

`.env.example`

```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/minicompete?schema=public
JWT_SECRET=supersecretjwt
REDIS_HOST=localhost
REDIS_PORT=6379
```

---

## 🐳 3. Start Infrastructure

```bash
docker-compose up -d
```

Services:

* Postgres → 5432
* Redis → 6379

---

## 🗄 4. Prisma

### Run migrations

```bash
cd apps/backend
npx prisma migrate dev
```

### Seed

```bash
npm run prisma:seed
```

Seeds:

* 2 organizers
* 5 users
* 5 competitions

---

## 🏃 5. Run Backend API

```bash
cd apps/backend
npm run dev
```

### Worker (separate terminal)

```bash
npm run worker
```

---

## 🎨 6. Run Frontend

```bash
cd apps/frontend
npm install
npm run dev
```

Frontend → [http://localhost:3001](http://localhost:3001)
Backend → [http://localhost:3000](http://localhost:3000)

---

## ⚙ Architecture Notes

### Idempotency

`POST /api/competitions/:id/register` requires:

```
Idempotency-Key: <uuid>
```

Flow:

1. Store key in DB inside transaction
2. If key exists → return previous result
3. Prevents double submissions

### Concurrency Control

* Prisma `$transaction`
* Row-level locking using `FOR UPDATE`
* Prevents seat oversell

### Queue + Worker

* BullMQ queue named `registrationQueue`
* Worker processes:

  * `registration:confirmation`
  * `registration:reminder`
* Writes to Mailbox table
* Retry attempts + DLQ table on failure

### Cron

* Runs every night
* Finds competitions starting in 24h
* Enqueues reminder:notify jobs

---

## 📮 Mailbox Table

Used instead of emails:

```
id
userId
to
subject
body
sentAt
```

Frontend shows these at `/mailbox`.

---

## 🧪 CURL Examples

### Signup

```bash
curl -X POST http://localhost:3000/api/auth/signup \
-H "Content-Type: application/json" \
-d '{"name":"A","email":"a@test.com","password":"123","role":"PARTICIPANT"}'
```

### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
-H "Content-Type: application/json" \
-d '{"email":"a@test.com","password":"123"}'
```

### Create Competition (Organizer)

```bash
curl -X POST http://localhost:3000/api/competitions \
-H "Authorization: Bearer <token>" \
-H "Content-Type: application/json" \
-d '{"title":"Hackathon","description":"Fun","capacity":50,"regDeadline":"2025-12-01T00:00:00.000Z"}'
```

### Register with Idempotency

```bash
curl -X POST http://localhost:3000/api/competitions/1/register \
-H "Authorization: Bearer <token>" \
-H "Idempotency-Key: 8e4c43f1-8a45-4cb5-916d-a23b3eaa5f14"
```
