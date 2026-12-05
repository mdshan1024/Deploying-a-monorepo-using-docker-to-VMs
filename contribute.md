# Contributing

Thank you for contributing to this Turborepo project.

## New project setup

### 1. Prerequisites

Install the following tools:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) 24 or later
- [npm](https://www.npmjs.com/) 11 or later
- [PostgreSQL](https://www.postgresql.org/) 16 or later
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (optional, for container builds)

Verify the installed versions:

```powershell
node --version
npm --version
git --version
```

### 2. Fork and clone the repository

Fork the repository on GitHub, then clone your fork:

```powershell
git clone https://github.com/<your-username>/Deploying-a-monorepo-using-docker-to-VMs.git
cd Deploying-a-monorepo-using-docker-to-VMs
git remote add upstream https://github.com/mdshan1024/Deploying-a-monorepo-using-docker-to-VMs.git
```

Create a separate branch before starting work:

```powershell
git switch -c feature/<short-description>
```

### 3. Install dependencies

From the repository root, install dependencies from the lockfile:

```powershell
npm ci
```

### 4. Configure PostgreSQL

Create a PostgreSQL database for local development. One option is to start PostgreSQL with Docker:

```powershell
docker run --name taskdb-postgres `
  -e POSTGRES_DB=taskdb `
  -e POSTGRES_USER=postgres `
  -e POSTGRES_PASSWORD=<your-password> `
  -p 5432:5432 `
  -d postgres:16
```

Create `packages/prisma/.env` from the example file and replace the placeholder values:

```powershell
Copy-Item packages/prisma/.env.example packages/prisma/.env
```

The database URL format is:

```env
DATABASE_URL="postgresql://postgres:<your-password>@localhost:5432/taskdb"
```

Never commit `.env` files or database credentials.

### 5. Set up the database

From the repository root, deploy the existing migrations and generate the Prisma client:

```powershell
npm run db:migrate
```

To create and apply a migration after changing `packages/prisma/prisma/schema.prisma`, run:

```powershell
cd packages/prisma
npx prisma migrate dev --name <migration-name>
cd ../..
npx prisma generate --schema packages/prisma/prisma/schema.prisma
```

### 6. Start the application

Start all development applications and packages:

```powershell
npm run dev
```

Or start an application individually:

```powershell
npm run start:web      # Web app at http://localhost:8000
npm run start:http     # HTTP API at http://localhost:3000
npm run start:ws       # WebSocket server at ws://localhost:4000
```

## Common commands

Run these commands from the repository root:

```powershell
npm run build
npm run lint
npm run check-types
npm run format
npm run dev
```

Build or develop a specific workspace with a Turborepo filter:

```powershell
npx turbo run build --filter=http-server...
npx turbo run dev --filter=web
npx turbo run dev --filter=ws-server
```

## Docker builds

Build an image with the matching Dockerfile:

```powershell
docker build -f docker/Dockerfile.FE -t turborepo-web .
docker build -f docker/Dockerfile.BE -t turborepo-http .
docker build -f docker/Dockerfile.WS -t turborepo-ws .
```

The Dockerfiles generate the Prisma client during the image build and run database migrations when the backend or WebSocket container starts. Provide `DATABASE_URL` to those containers at runtime using your deployment platform's secret mechanism; do not put production credentials in Docker build arguments or source control. The web image does not run migrations.

## Before submitting a pull request

1. Keep changes focused and update documentation when behavior or setup changes.
2. Run formatting, linting, type checks, and a build.
3. Test the affected application locally.
4. Review the diff and remove secrets or generated files.
5. Push the branch and open a pull request against `main`:

```powershell
git add .
git commit -m "Describe your change"
git push origin feature/<short-description>
```

Suggested pull request checklist:

- [ ] The code builds successfully.
- [ ] Lint and type-check commands pass.
- [ ] Database migrations are included for schema changes.
- [ ] Environment variables are documented, but secrets are not committed.
- [ ] The relevant HTTP, WebSocket, or web flows were tested.