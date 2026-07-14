# Express TypeScript Prisma

Backend sederhana menggunakan Express, TypeScript, PostgreSQL, dan Prisma.

## Tech Stack

- Express
- TypeScript
- Prisma
- PostgreSQL

## Setup

Install dependencies:

```bash
npm install
```

Salin file environment:

```bash
cp .env.example .env
```

Isi `DATABASE_URL` di `.env` sesuai database PostgreSQL lokal atau remote.

Validasi schema Prisma:

```bash
npx prisma validate
```

Jalankan migration:

```bash
npx prisma migrate dev
```

Generate Prisma Client:

```bash
npx prisma generate
```

Jalankan development server:

```bash
npm run dev
```

## Scripts

- `npm run dev` menjalankan server development dengan `tsx watch`.
- `npm run build` compile TypeScript ke folder `dist`.
- `npm start` menjalankan hasil build dari `dist/server.js`.
- `npm run type-check` mengecek TypeScript tanpa menghasilkan file build.

## Endpoints

- `GET /health`
- `GET /products`
- `POST /products`
- `GET /products/:id`
- `PUT /products/:id`
- `DELETE /products/:id`
