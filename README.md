# Everest Executive Limo LLC — Frontend Application

> **Premier Executive Ground Transportation & Airport Transfer Service**  
> Servicing Harrisburg (MDT), Philadelphia (PHL), New York (JFK & LGA), Newark (EWR), and Washington D.C. corridors.

---

## 📁 Repository Structure
All frontend source code, configuration files, and assets are housed in the [`frontend/`](./frontend) directory:
```text
limo_frontend/
├── frontend/
│   ├── public/              # High-resolution WebP images & static assets
│   ├── src/                 # React components, pages, context, and services
│   │   ├── components/      # UI components (booking, admin, common, home)
│   │   ├── pages/           # Client & Admin pages
│   │   ├── services/api.js  # SWR in-memory caching API client
│   │   └── context/         # Auth and state contexts
│   ├── index.html           # HTML template
│   ├── package.json         # React 19, Tailwind, Lucide, GSAP dependencies
│   ├── vite.config.js       # Vite build & /api reverse proxy configuration
│   ├── tailwind.config.js   # Bespoke luxury theme styling
│   └── vercel.json          # Production SPA rewrites
└── README.md
```

* **Backend Repository**: The FastAPI REST backend is maintained in [limo_backend](https://github.com/prashannapudasaini/limo_backend).

---

## 🚀 Quick Start

### 1. Navigate to the Frontend Directory
```bash
cd frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
The application will launch at `http://localhost:5173`, automatically proxying `/api` requests to the FastAPI backend at `http://localhost:5000`.

### 4. Production Build
```bash
npm run build
```

---

## 🔒 Admin Credentials
- **Route**: `/admin/login`
- **Email**: `admin@everestlimo.com`
- **Password**: `EverestAdmin2026!`
