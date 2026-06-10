# Roshan Dum Biryani — Cloud Kitchen Website

## Original Problem Statement
"I am running cloud kitchen. I have to create web application can you help me. Simple ui with detailed information."

User shared brand label images for **Roshan Dum Biryani** (Lakkireddipalli, Hyderabad) — Hyderabadi Chicken Dum Biryani cloud kitchen.
Contact: 8919673150 · Minimum 5 plates · 2 hours advance notice.

## Architecture
- **Backend**: FastAPI + Motor (MongoDB async) — `/app/backend/server.py`
- **Frontend**: React 19 + Tailwind + shadcn/ui + sonner + lucide-react
- **DB**: MongoDB collection `orders`
- **Routes**: `/` (Landing), `/admin` (Kitchen dashboard)

## User Personas
1. **Customer** — visits site, browses menu, calls or fills the order request form.
2. **Kitchen Owner** — checks `/admin` dashboard for incoming orders, updates status.

## Core Requirements
- Showcase signature Hyderabadi biryanis (bilingual EN/Telugu)
- Display "How to Order" rules (5 plates min, 2 hr advance)
- Capture order requests with name, phone, plates, date, time, address, item, notes
- Admin dashboard to view & update order status (new → contacted → confirmed → completed/cancelled)
- Hygiene/authenticity messaging, hero, testimonials, footer with all contact channels

## What's Been Implemented (2026-02)
### Backend (`/api/...`)
- `GET /api/` health
- `GET /api/menu` — 3 static items (Chicken Dum, Mutton Dum, Veg Dum) with bilingual names
- `POST /api/orders` — create order (Pydantic enforces plates 5..500)
- `GET /api/orders` — list orders (newest first)
- `PATCH /api/orders/{id}` — update status (5 states)
- `GET /api/stats` — total/new/completed orders + total plates aggregated

### Frontend
- Landing: Navbar · Hero (Charminar silhouette, biryani photo, steam, hygiene badge) · Menu (3 cards from API) · How-to-Order (5 step ritual) · About (4 craft pillars) · Order Form · Testimonials · Footer (call/WhatsApp/hours)
- Admin `/admin`: 4 stat cards, status filter chips, order rows with status dropdown
- Bilingual Telugu accents throughout (Noto Sans Telugu font loaded)
- Royal Hyderabadi dark-green (#0A130D) + antique-gold (#D4AF37) + maroon (#8B0000) palette
- Cormorant Garamond display + Outfit body fonts, grain overlay, fade-up animations

### Test Status (iteration_1.json)
- Backend 100% · Frontend 100% · No critical issues

## Prioritized Backlog
### P0 — Done
- Landing page MVP, order form, admin dashboard, all CRUD endpoints

### P1 — Next
- WhatsApp auto-message to owner on new order (Twilio/wati or wa.me deep link)
- SMS/OTP confirmation to customer
- Razorpay/UPI advance-payment option (50% deposit on confirmation)
- Owner login (JWT) for `/admin` route
- Image gallery upload + Cloudinary/object-storage backing for menu items
- Editable menu (CMS-style page for owner)

### P2 — Future
- Daily order calendar view + capacity blocking
- Customer order tracking page with token
- Loyalty / referral program
- Google Reviews embed + Maps directions
- PWA / Add-to-home-screen

## Files
- `/app/backend/server.py`
- `/app/frontend/src/pages/Landing.jsx`, `/app/frontend/src/pages/Admin.jsx`
- `/app/frontend/src/components/*` (Navbar, Hero, MenuSection, HowToOrder, About, OrderForm, Testimonials, Footer)
- `/app/frontend/src/constants/testIds/index.js`
- `/app/frontend/src/index.css` (theme tokens, fonts, animations)
- `/app/design_guidelines.json`
