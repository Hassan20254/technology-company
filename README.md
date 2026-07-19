# Nexara — Company Website

موقع شركة تكنولوجيا احترافي مبني بـ React + Vite.

## 🗂️ هيكل المشروع

```
src/
├── components/
│   ├── common/          # Navbar, Footer, Cursor
│   └── sections/        # Hero, About, Services, Portfolio, Team, Contact
├── constants/
│   └── data.js          # كل البيانات الثابتة
├── context/
│   └── AppContext.jsx    # Global state
├── hooks/
│   ├── useCursor.js
│   ├── useScrolled.js
│   └── useScrollSpy.js
├── services/
│   └── api.js           # Axios + API calls
├── styles/
│   └── globals.css      # Design tokens + base styles
├── App.jsx
└── main.jsx
```

## 🚀 تشغيل المشروع

```bash
# تثبيت الـ packages
npm install

# نسخ ملف الـ environment
cp .env.example .env

# تشغيل الـ dev server
npm run dev
```

## 🔌 ربطه بالـ Laravel Backend

في ملف `.env`:
```
VITE_API_URL=http://localhost:8000/api/v1
```

## 📦 Build للـ Production

```bash
npm run build
```
