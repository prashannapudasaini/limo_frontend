# Everest Executive Limo — React Client

## 🚀 Quick Start
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

## 🌐 API Integration
The client communicates with the backend via Vite's proxy configured in `vite.config.js`:
- Dev Proxy: `/api` -> `http://localhost:5000`
- Cache: Client-side in-memory SWR caching in `src/services/api.js` with auto-invalidation on write operations.
