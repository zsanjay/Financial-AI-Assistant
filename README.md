# Financial AI Assistant

An AI-powered KYC and financial onboarding platform for banks, fintechs, and regulated financial services teams.

This repository contains:

- `Frontend/` - a Next.js + React UI for onboarding, document upload, dashboard, and AI chat
- `Backend/` - a Spring Boot 4 API layer for authentication, customer onboarding, case/session management, document processing, and AI-assisted verification

## Business Use Case

Financial institutions spend a large amount of time manually collecting customer details, reviewing uploaded documents, validating KYC information, and answering onboarding questions. This project is designed to reduce that manual effort by combining:

- Digital customer signup and login
- Case creation for each onboarded customer
- Secure document upload and storage
- Automated document validation and extraction
- AI-assisted KYC review and support chat
- Verification and dashboard views for operations teams

The main business goals are:

1. Reduce onboarding turnaround time
2. Improve document quality and completeness
3. Lower manual review effort for compliance and operations teams
4. Provide a guided, self-service experience for end users
5. Keep a searchable audit trail of sessions, uploads, and verification outcomes

Typical users include:

- Retail banking onboarding teams
- Fintech onboarding and compliance teams
- KYC operations analysts
- Relationship managers
- Customer support agents

## Core Product Flow

1. A user signs up with identity details such as name, email, nationality, date of birth, and mobile number.
2. The user logs in and receives an authenticated session.
3. A case is created for the customer.
4. The user uploads KYC documents such as passport, Emirates ID, national ID, bank statement, or other supporting files.
5. The backend validates, stores, and processes uploaded documents.
6. The dashboard and verification screens show case progress and document status.
7. The AI chat assistant helps users and reviewers ask questions about the onboarding journey or the uploaded documents.

## Frontend Tech Stack

The frontend is built with:

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- `react-dropzone` for drag-and-drop uploads
- `lucide-react` for icons
- `ai` package for chat-ready UI integration

Frontend capabilities include:

- Login screen
- Signup screen with validation
- Dashboard
- Upload documents page
- KYC verification result page
- AI chat assistant page
- Protected routes for authenticated users

## Backend Tech Stack

The backend is built with:

- Spring Boot 4.1
- Java 21
- Spring Security
- Spring Web MVC
- Spring Data JPA
- Spring Validation
- Spring Batch
- Spring AI
- PostgreSQL
- pgvector for vector search
- Flyway
- OpenTelemetry
- OpenAPI Generator
- JWT-based authentication and refresh tokens
- WebAuthn / passkey support

Backend capabilities include:

- Customer signup and login
- JWT access token and refresh token issuance
- Passkey sign-in support
- Case and session lifecycle management
- Document upload and storage
- Document ingestion and processing
- AI chat endpoints
- KYC and dashboard APIs
- OpenAPI-generated controller interfaces and DTOs

## Architecture Overview

The application follows a split frontend/backend architecture:

- The `Frontend/` app handles user interaction and calls backend APIs
- The `Backend/` app exposes REST endpoints and manages business logic
- PostgreSQL stores customer, document, chat session, and case data
- Ollama or an AI provider can be used for model-backed workflows
- pgvector supports retrieval and AI-assisted document search patterns

## Repository Structure

```text
Financial AI Assistant/
  Frontend/   Next.js application
  Backend/    Spring Boot API application
```

## Prerequisites

Make sure you have:

- Node.js 20+ for the frontend
- Java 21 for the backend
- Maven 3.9+ or the included Maven wrapper
- PostgreSQL running locally, or Docker for the backend stack
- An AI provider key if your backend uses hosted model APIs

## Environment Variables

### Frontend

Create a `.env.local` file inside `Frontend/` if needed:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api/v1
```

### Backend

The backend reads the following important variables:

```bash
OPEN_AI_KEY=your-openai-key
JWT_SECRET_BASE64=your-base64-encoded-secret
```

The default backend application configuration is in:

- [`Backend/src/main/resources/application.yaml`](./Backend/src/main/resources/application.yaml)

## How to Run Locally

### 1. Start the backend dependencies

The backend compose file includes PostgreSQL, Ollama, and observability tooling:

```bash
cd Backend
docker compose -f compose.yaml up -d
```

This starts:

- `pgvector` on port `5432`
- `ollama` on port `11434`
- `grafana-lgtm` on ports `3030`, `4317`, and `4318`

### 2. Run the backend API

```bash
cd Backend
./mvnw spring-boot:run
```

If you are on Windows:

```bash
cd Backend
mvnw.cmd spring-boot:run
```

The backend typically runs on:

- `http://localhost:8080`

### 3. Run the frontend app

```bash
cd Frontend
npm install
npm run dev
```

The frontend typically runs on:

- `http://localhost:3000`

## Build Commands

### Frontend

```bash
cd Frontend
npm run build
npm start
```

### Backend

```bash
cd Backend
./mvnw clean test
./mvnw clean package
```

## OpenAPI Generation

The backend uses OpenAPI Generator to create Spring interfaces and models from:

- [`Backend/src/main/resources/openapi/financial-ai-assistant-openapi.yaml`](./Backend/src/main/resources/openapi/financial-ai-assistant-openapi.yaml)

Generation is configured in:

- [`Backend/pom.xml`](./Backend/pom.xml)

This helps keep the API contract and backend implementation aligned.

## Main Backend Domains

The backend is organized around these areas:

- `auth` - JWT, refresh tokens, passkeys
- `controller` - REST entry points
- `service` - business logic
- `repository` - persistence access
- `entity` - JPA entities
- `model` - OpenAPI-generated DTOs
- `exception` - custom error handling
- `config` - Spring security and application config

## Main Frontend Screens

The UI currently includes:

- Login
- Signup
- Dashboard
- Upload documents
- KYC verification result
- AI chat assistant

## Business Value

This platform is useful when an organization wants to:

- onboard customers faster
- reduce manual KYC review
- centralize customer documents and verification status
- enable an AI assistant for support and review workflows
- create a more modern digital onboarding journey

## Notes

- The project is designed for local development and iterative API/UI work.
- The frontend talks to the backend through the configured API base URL.
- Authenticated routes are protected in the UI layer.
- The backend is prepared for token-based authentication and refresh flows.

## License

Add your preferred license here before distributing the project externally.
