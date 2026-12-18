# MyAPi — Swagger Petstore v3 API Automation

TypeScript API test automation framework built with **Playwright Test**, **Axios**, and **dotenv** targeting the [Swagger Petstore v3](https://petstore3.swagger.io/) `/pet` API.

## Project Structure

```text
.
├── .env.example                      # Example environment configuration
├── package.json
├── playwright.config.ts              # Playwright configuration (loads .env)
├── src
│   ├── base
│   │   ├── ApiClientBase.ts          # Configures Axios default headers & validateStatus
│   │   ├── ApiClient.ts              # Singleton wrapper around ApiClientBase
│   │   └── ServiceBase.ts            # Base HTTP client (get, post, put, delete)
│   ├── models
│   │   ├── requests
│   │   │   └── PetRequest.ts         # PetCategory, PetTag, PetStatus, PetRequest
│   │   └── response
│   │       └── PetResponse.ts        # PetResponse, PetApiResponse
│   └── services
│       └── PetService.ts             # Petstore v3 /pet service methods
└── tests
    └── pet.spec.ts                   # API tests for Petstore v3 /pet endpoints
```

## Prerequisites

- Node.js (LTS recommended)
- npm

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create your `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

3. Review `.env`:
   ```env
   PETSTORE_BASEURL=https://petstore3.swagger.io/api/v3
   PETSTORE_API_KEY=special-key
   ```

## Running Tests

Run all tests across all configured Playwright projects:
```bash
npx playwright test
```

Run the pet API tests on a single project (recommended for API suites):
```bash
npx playwright test tests/pet.spec.ts --project=chromium
```

Run smoke tests only:
```bash
npx playwright test --grep @Smoke --project=chromium
```

Open the HTML test report:
```bash
npx playwright show-report
```

## Architecture

- **`ApiClientBase` & `ApiClient`** (`src/base/`): Provides a singleton Axios client with `Content-Type: application/json`, `Accept: application/json`, and `validateStatus: () => true` so tests can assert both `2xx` and error status codes (`401`, `404`, etc.) without Axios throwing.
- **`ServiceBase`** (`src/base/ServiceBase.ts`): Exposes typed generic `get<T>`, `post<T>`, `put<T>`, and `delete<T>` methods.
- **`PetService`** (`src/services/PetService.ts`): Extends `ServiceBase` for `/pet`, injects `api_key` from `PETSTORE_API_KEY` by default, and accepts an optional `apiKey` parameter on every method for per-call overrides (such as negative auth tests).
- **Models** (`src/models/`): `PetRequest`, `PetResponse`, and `PetApiResponse` define request and response payloads.

## Covered Endpoints (`PetService`)

| Method | Endpoint | `PetService` Method |
| :--- | :--- | :--- |
| `POST` | `/pet` | `addPet(pet, apiKey?)` |
| `PUT` | `/pet` | `updatePet(pet, apiKey?)` |
| `GET` | `/pet/{petId}` | `getPetById(petId, apiKey?)` |
| `GET` | `/pet/findByStatus` | `findPetsByStatus(status, apiKey?)` |
| `GET` | `/pet/findByTags` | `findPetsByTags(tags, apiKey?)` |
| `POST` | `/pet/{petId}` | `updatePetWithForm(petId, name?, status?, apiKey?)` |
| `POST` | `/pet/{petId}/uploadImage` | `uploadImage(petId, imageData, additionalMetadata?, apiKey?)` |
| `DELETE` | `/pet/{petId}` | `deletePet(petId, apiKey?)` |
