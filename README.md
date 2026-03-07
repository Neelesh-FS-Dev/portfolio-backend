# Neelesh Portfolio Backend API

REST API backend for the portfolio — built with Node.js + Express.
Flat JSON file storage, JWT admin auth, contact form via nodemailer, rate limiting, CORS, and helmet security.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy env file and fill in your values
cp .env.example .env

# 3. Run in dev mode (with auto-reload)
npm run dev

# 4. Run in production
npm start
```

Server starts at: `http://localhost:5000`

---

## 📡 API Endpoints

### Health
| Method | Endpoint   | Description          |
|--------|------------|----------------------|
| GET    | `/`        | API info & endpoint list |
| GET    | `/health`  | Uptime check         |

---

### Projects — `/api/projects`
| Method | Endpoint               | Description                        |
|--------|------------------------|------------------------------------|
| GET    | `/api/projects`        | All projects (paginated)           |
| GET    | `/api/projects/:id`    | Single project by id               |

**Query params:**
- `page` (default: 1)
- `limit` (default: 10, max: 50)
- `type` → `mobile` or `web`
- `search` → searches title, subtitle, stack

```
GET /api/projects?type=mobile&page=1&limit=5
GET /api/projects?search=shopify
GET /api/projects/soul33
```

---

### Blogs — `/api/blogs`
| Method | Endpoint              | Description             |
|--------|-----------------------|-------------------------|
| GET    | `/api/blogs`          | All blogs (paginated)   |
| GET    | `/api/blogs/:slug`    | Single blog by slug     |

**Query params:**
- `page`, `limit`
- `domain` → `mobile` or `web`
- `tag` → filter by tag name
- `search` → searches title & excerpt

```
GET /api/blogs?domain=mobile&limit=4
GET /api/blogs?tag=React Native
GET /api/blogs/rn-new-architecture
```

---

### Experience — `/api/experience`
| Method | Endpoint                   | Description                |
|--------|----------------------------|----------------------------|
| GET    | `/api/experience`          | All experience             |
| GET    | `/api/experience/:id`      | Single entry by id         |

**Query params:**
- `type` → `current` or `past`

---

### Skills — `/api/skills`
| Method | Endpoint                    | Description                        |
|--------|-----------------------------|------------------------------------|
| GET    | `/api/skills`               | Full skills object                 |
| GET    | `/api/skills/stack`         | Tech stack bars only               |
| GET    | `/api/skills/categories`    | Skill category cards               |

**Query params for `/categories`:**
- `domain` → `mobile`, `web`, or `both`

---

### Education — `/api/education`
| Method | Endpoint                          | Description          |
|--------|-----------------------------------|----------------------|
| GET    | `/api/education`                  | Full education data  |
| GET    | `/api/education/certifications`   | Certs only           |
| GET    | `/api/education/achievements`     | Achievements only    |

---

### Contact — `/api/contact`
| Method | Endpoint        | Description          |
|--------|-----------------|----------------------|
| POST   | `/api/contact`  | Send contact message |

**Body (JSON):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Job Opportunity",
  "message": "Hi Neelesh..."
}
```

Rate limited to **5 requests per hour** per IP.

---

### Admin — `/api/admin` (JWT protected)

#### Login
```
POST /api/admin/login
Body: { "username": "admin", "password": "your_password" }
Returns: { "token": "eyJ..." }
```

Use the token as: `Authorization: Bearer <token>`

#### Protected routes
| Method | Endpoint                     | Description              |
|--------|------------------------------|--------------------------|
| POST   | `/api/admin/projects`        | Add new project          |
| PUT    | `/api/admin/projects/:id`    | Update project by id     |
| DELETE | `/api/admin/projects/:id`    | Delete project           |
| POST   | `/api/admin/blogs`           | Add new blog             |
| PUT    | `/api/admin/blogs/:slug`     | Update blog by slug      |
| DELETE | `/api/admin/blogs/:slug`     | Delete blog              |

---

## 🌐 Free Deployment Options

### Option 1: Render (recommended — free tier)
1. Push to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your repo
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables from `.env.example`
7. Done — you get a `https://your-app.onrender.com` URL

### Option 2: Railway
1. Push to GitHub
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
3. Add env variables in the Variables tab
4. Railway auto-detects Node.js and deploys

### Option 3: Fly.io
```bash
npm install -g flyctl
fly auth login
fly launch
fly deploy
```

---

## 🔒 Environment Variables

| Variable           | Description                              |
|--------------------|------------------------------------------|
| `PORT`             | Server port (default: 5000)              |
| `NODE_ENV`         | `development` or `production`            |
| `JWT_SECRET`       | Secret for JWT signing (make it long!)   |
| `ADMIN_USERNAME`   | Admin login username                     |
| `ADMIN_PASSWORD`   | Admin login password                     |
| `SMTP_HOST`        | SMTP server (e.g. smtp.gmail.com)        |
| `SMTP_PORT`        | SMTP port (587 for TLS)                  |
| `SMTP_USER`        | Your Gmail address                       |
| `SMTP_PASS`        | Gmail App Password (not your main pass)  |
| `CONTACT_RECEIVER` | Email to receive contact form messages   |
| `ALLOWED_ORIGINS`  | Comma-separated frontend URLs for CORS   |

---

## 📁 Project Structure

```
portfolio-backend/
├── data/                    ← JSON data files (edit these to update content)
│   ├── projects.json
│   ├── blogs.json
│   ├── experience.json
│   ├── skills.json
│   └── education.json
├── src/
│   ├── index.js             ← Entry point
│   ├── middleware/
│   │   ├── auth.js          ← JWT verification
│   │   └── paginate.js      ← Pagination helper
│   └── routes/
│       ├── projects.js
│       ├── blogs.js
│       ├── experience.js
│       ├── skills.js
│       ├── education.js
│       ├── contact.js
│       └── admin.js
├── .env.example
├── .gitignore
└── package.json
```

---

## 📮 Response Format

All endpoints return a consistent JSON shape:

```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "total": 5,
    "page": 1,
    "limit": 10,
    "pages": 1,
    "hasNext": false,
    "hasPrev": false
  }
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error description"
}
```
