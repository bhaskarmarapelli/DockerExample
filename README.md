# Simple 2–3 Module Web App with Automated CI/CD

This repository contains a **React frontend**, a **Node/Express backend**, and an **Nginx reverse proxy** (via the frontend image) to create a simple, production-like setup. It includes:

- Unit/integration **tests** (Vitest for frontend, Jest + Supertest for backend)
- **Docker** images for each module
- **GitHub Actions** CI/CD that:
  - Runs tests on every push to `main`
  - Builds & pushes images to **GitHub Container Registry (GHCR)**
  - **Deploys** to your server via SSH and `docker compose`

> Modules: **frontend (React + Nginx)** and **backend (Node/Express)**. Nginx inside the frontend container proxies `/api` to the backend.

---

## Prerequisites

- GitHub repo (push these files to it)
- A Linux server (Ubuntu 22.04+ recommended) with:
  - `docker` and `docker compose` installed (see `deploy/server-setup.sh`)
  - SSH access
- A domain or public IP pointing to the server (optional)

---

## Local Development

### 1) Run everything with Docker (dev)

```bash
docker compose -f docker-compose.dev.yml up --build
# Frontend at http://localhost:8080  (Nginx + built assets)
# Backend  at http://localhost:5000  (Express API)
```

Or run modules separately without Docker:
- **Frontend**: `cd frontend && npm install && npm run dev`
- **Backend**:  `cd backend && npm install && npm run dev`

### 2) Run tests

```bash
# Frontend
cd frontend && npm install && npm test

# Backend
cd backend && npm install && npm test
```

---

## CI/CD (GitHub Actions + GHCR)

The workflow file is at **`.github/workflows/ci-cd.yml`**. It does:

1. **Test** both modules.
2. **Build** two images and push to **GHCR** (tags: `latest` and commit SHA).
3. **Deploy** over SSH to your server, updating containers with the new images.

### Setup Required

In your GitHub repo:

- Go to **Settings → Actions → General** and ensure workflows are enabled.
- Go to **Settings → Secrets and variables → Actions → New repository secret** and add:

  - `SERVER_HOST` – your server IP or domain
  - `SERVER_USER` – SSH user (e.g., `ubuntu`)
  - `SSH_PRIVATE_KEY` – contents of your private key allowing SSH to the server

> No registry secrets needed for GHCR; the workflow uses `GITHUB_TOKEN`.

On your **server**, run:

```bash
# One-time setup on a fresh Ubuntu server
sudo bash -c "$(cat deploy/server-setup.sh)"
```

> Or simply run the commands inside `deploy/server-setup.sh` manually.

Create a directory for deployment and place **`docker-compose.yml`** there (or the workflow will create/update it remotely):

```bash
sudo mkdir -p /opt/simple-app
sudo chown $USER:$USER /opt/simple-app
```

First deployment happens automatically when you **push to `main`**.

---

## Compose Files

- **`docker-compose.dev.yml`** – local dev (build from source)
- **`docker-compose.yml`** – production (uses prebuilt registry images)

You can override which images are used by setting environment variables `API_IMAGE` and `WEB_IMAGE`.

---

## Endpoints

- Frontend: `/` – React app
- Backend API:
  - `GET /api/health` → `{ status: "ok" }`
  - `GET /api/todos`  → list todos
  - `POST /api/todos` → create todo `{ text: string }`

---

## Troubleshooting

- Ports in use? Change `ports` in compose files.
- CI fails to push to GHCR? Ensure GHCR is enabled for your org/user, and `GITHUB_TOKEN` has default permissions.
- Can't SSH from Actions? Ensure your server allows your private key; add its **public** pair to `~/.ssh/authorized_keys`.

Happy shipping! 🚀
