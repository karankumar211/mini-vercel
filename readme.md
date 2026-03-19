# Mini Vercel

A minimal “Vercel-like” deployer that lets you deploy a React repository from GitHub to AWS S3 with a one-click flow.

- Frontend: React + Vite
- Backend: Express (Node.js)
- Build: `npm install` and `npm run build` on cloned repository
- Storage: AWS S3 static website host

## Project Structure

- `frontend/`: React app UI for user input and deployment status
  - `src/App.jsx`: main deployment form
  - `package.json`: dependencies and scripts (`dev`, `build`, `lint`, `preview`)
- `server/`: Node.js API that clones, builds, and uploads projects
  - `index.js`: Express server, CORS, and route config
  - `routes/project.route.js`: `/api/project/deploy`
  - `controllers/project.controller.js`: orchestrates clone->build->upload
  - `services/git.service.js`: Git cloning into `__outputs/<slug>`
  - `services/built.service.js`: runs `npm install && npm run build`
  - `services/upload.service.js`: uploads `dist` to S3 and returns website URL

## Prerequisites

- Node.js v18+ (or compatible)
- npm
- Git CLI
- AWS account with S3 bucket configured for static website hosting
- `.env` file in `server/` with:
  - `AWS_REGION`
  - `AWS_ACCESS_KEY_ID`
  - `AWS_SECRET_ACCESS_KEY`
  - `AWS_BUCKET_NAME`

## Setup

### 1. Frontend

```bash
cd frontend
npm install
npm run dev
```

### 2. Server

```bash
cd server
npm install
node index.js
```

- Server listens on `http://localhost:9000`
- API endpoint: `POST /api/project/deploy`

## How to Use

1. Open the frontend app in browser (e.g., `http://localhost:5173`).
2. Enter a GitHub repo URL (React/Vite project).
3. Click `Deploy`.

The backend will:
- clone the repo into `server/__outputs/<slug>`
- run `npm install && npm run build`
- upload contents of `dist/` to S3 under `<slug>/*`
- return a static URL like `http://<bucket>.s3-website.<region>.amazonaws.com/<slug>/index.html`

## API

### POST `/api/project/deploy`

Body JSON:
- `gitURL` (or `gitUrl`): repository clone URL
- `slug`: unique deploy key

Response (200):
- `message`, `path`, `buildPath`, `url`

Errors:
- 400 for missing required fields
- 500 for clone/build/upload failures

## Notes

- Assumes the target GitHub repository is a Node-based web app with `npm run build` producing `dist/`.
- For production, add queueing, concurrency control, retry strategies, and security checks (validate git URL, sanitize slug, limit repo size).
- This solution uses local disk cloning and can be extended to Docker or serverless functions.

## Troubleshooting

- `git clone` fails: confirm `gitURL` is valid & reachable.
- `npm install` fails: examine build log and dependency issues.
- S3 upload fails: check AWS credentials, bucket policy, and region.
