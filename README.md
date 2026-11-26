# Education Administrative Portal

A full-stack administrative application for a private education business, built for the GSG Full
Stack Assignment. Administrators can register teachers, browse the teacher list, create classes
with a form teacher, and browse classes.

All application code is written in TypeScript, with a React web client, a Node.js API, and a
PostgreSQL database. Login and access control are intentionally out of scope, as specified in the
assignment brief.

## Contents

- [Overview](#overview)
- [Tech stack](#tech-stack)
- [Repository structure](#repository-structure)
- [Getting started](#getting-started)
- [Screens and routes](#screens-and-routes)
- [API reference](#api-reference)
- [Data model](#data-model)
- [Assumptions](#assumptions)

## Overview

The system supports the four required administrator flows:

1. Register a teacher.
2. Retrieve the list of teachers.
3. Add a class with a form teacher.
4. Retrieve the list of classes.

A teacher can be the form teacher of at most one class. Classes reference their teacher by email in
the API, while the class listing embeds only the form teacher's name.

The front end follows the supplied Figma screens for the required flows and uses the same input
controls. It is not intended to be pixel-perfect, as permitted by the brief.

## Tech stack

| Area      | Technology                                           |
| --------- | ---------------------------------------------------- |
| Front end | React 19, TypeScript, Vite, Ant Design, React Router |
| Back end  | Node.js, Express 5, TypeScript, Zod                  |
| Database  | PostgreSQL with Prisma ORM                           |
| Tooling   | ESLint, TypeScript compiler, tsx                     |

## Repository structure

```text
education-admin/
├── client/                       React single-page application
│   └── src/
│       ├── api/                  Typed fetch wrappers for the API
│       ├── components/           Shared layout and empty-state components
│       ├── features/             Teacher and class pages, tables, and forms
│       ├── types/                Client-side API types
│       ├── theme.ts              Ant Design theme
│       ├── App.tsx               Routes and layout
│       └── main.tsx              Application entry point
├── server/                       Node.js API
│   ├── prisma/
│   │   ├── schema.prisma         Database models
│   │   └── migrations/           Prisma migrations
│   └── src/
│       ├── modules/              Teacher and class modules
│       ├── middleware/           Validation, error handling, 404 handling
│       ├── lib/                  Prisma client and shared error helpers
│       ├── app.ts                Express application setup
│       └── index.ts              Server entry point
├── .nvmrc                        Node.js version
└── README.md
```

The generated Prisma client lives in `server/src/generated/prisma` and is intentionally excluded
from Git. It is recreated with `npx prisma generate` during setup.

## Getting started

### Prerequisites

- **Node.js 22** (see [.nvmrc](.nvmrc))
- **PostgreSQL**
- **PostgreSQL Database**: A dedicated empty database is required as the application's tables will be created in the configured dstabase. An existing PostgreSQL database can be used, or a new one can be created as described below.

#### Optional: Create database

Create the default `education_admin` database via pgAdmin or running either of the following commands:

```bash
createdb education_admin
```

```bash
psql -U postgres -c "CREATE DATABASE education_admin;"
```

### 1. Configure the environment

The API reads its configuration from `server/.env`, which is excluded from Git. Create it from the
committed [example](server/.env.example):

```dotenv
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/education_admin"
```

| Variable       | Required | Default | Description                                 |
| -------------- | -------- | ------- | ------------------------------------------- |
| `DATABASE_URL` | Yes      | —       | PostgreSQL connection string used by Prisma |

Set `DATABASE_URL` to the database you are using, updating the credentials or database name if
needed.

### 2. Set up and run the API

From the repository root:

```bash
cd server
npm install
npx prisma generate
npx prisma migrate deploy
npm run dev
```

The API listens on **http://localhost:3001** by default. The startup log should read:

```text
API listening on http://localhost:3001
```

`npx prisma generate` is required after a fresh clone because the generated Prisma client is not
committed. `npx prisma migrate deploy` applies the migration in `server/prisma/migrations` without
creating new migrations.

### 3. Set up and run the web client

In a second terminal, from the repository root:

```bash
cd client
npm install
npm run dev
```

The client runs on **http://localhost:5173**. Vite proxies requests under `/api` to
`http://localhost:3001`, so the API server must be running as well.

### 4. Verify the setup

Open <http://localhost:5173>. The default route redirects to the Classes page, which shows an empty
state on a fresh database.

You can also check the API directly:

```bash
curl http://localhost:3001/api/teachers
curl http://localhost:3001/api/classes
```

Both should return `200` with an empty `data` array on a fresh database.

## Screens and routes

| Route           | Screen                  |
| --------------- | ----------------------- |
| `/classes`      | Class list              |
| `/classes/new`  | Add class form          |
| `/teachers`     | Teacher list            |
| `/teachers/new` | Add teacher form        |
| Any other route | Redirects to `/classes` |

## API reference

All endpoints are under `/api`. Request and response bodies are JSON, and POST requests must send
`Content-Type: application/json`.

| Method | Endpoint        | Request body                                | Success response                  |
| ------ | --------------- | ------------------------------------------- | --------------------------------- |
| `POST` | `/api/teachers` | `name`, `subject`, `email`, `contactNumber` | `201` — created teacher in `data` |
| `GET`  | `/api/teachers` | —                                           | `200` — teacher list in `data`    |
| `POST` | `/api/classes`  | `level`, `name`, `teacherEmail`             | `201` — created class in `data`   |
| `GET`  | `/api/classes`  | —                                           | `200` — class list in `data`      |

A teacher record contains `name`, `subject`, `email`, and `contactNumber`. A class record contains
`level`, `name`, and `formTeacher: { name }`.

Error responses use 4xx/5xx status codes with this body format:

```json
{ "error": "A meaningful error message" }
```

| Status | Cause                                              |
| ------ | -------------------------------------------------- |
| `400`  | Missing or invalid fields. (E.g. duplicate fields) |
| `404`  | Unknown route                                      |
| `413`  | Request body exceeds the JSON body limit           |
| `500`  | Unexpected server or database failure              |

## Data model

```text
Teacher
  name           text
  subject        text
  email          text  (primary key)
  contactNumber  text

Class
  level             text
  name              text  (primary key)
  formTeacherEmail  text  (unique, foreign key to Teacher.email)
```

A teacher has at most one class, enforced by the unique `formTeacherEmail` constraint. A class must
reference an existing teacher, enforced by the foreign key. All fields are required, and the
database columns are `NOT NULL`.

## Assumptions

- Emails are the unique identifier for teachers. Emails are assumed to be case-insensitive, so they are trimmed and converted to lower case before storage.
- Contact numbers must be exactly 8 digits.
- Class names are the unique identifiers for classes.
- All fields are required when creating a teacher or class.
