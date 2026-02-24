# Blogify API - Architectural Blueprint

This is the consolidated architectural blueprint for the Blogify API, developed as the final checkpoint for Module 2.

## Features
- **Clean Architecture**: `index.js` handles high-level setup and middleware only.
- **Modular Routing**: Resource-specific routers are delegated from a master index router.
- **API Versioning**: All routes are prefixed with `/api/v1`.
- **Controller Pattern**: Route handlers are separated into dedicated controller files.
- **Standardized Responses**: Consistent JSON response format for all endpoints.
- **Global Error Handling**: Professional error responses for server-side issues.

## Tech Stack
- **Node.js**
- **Express.js**
- **dotenv** (Environment variables)
- **nodemon** (Development)

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/posts` | Fetch all blog posts |
| GET | `/api/v1/posts/:id` | Fetch a single post by ID |
| POST | `/api/v1/posts` | Create a new blog post |

## Standard Response Format
```json
{
  "success": true,
  "message": "Descriptive success message",
  "data": { ... }
}
```

## Setup
1. Clone the repository
2. Install dependencies: `npm install`
3. Create a `.env` file with `PORT=5000`
4. Start the server: `npm run dev`