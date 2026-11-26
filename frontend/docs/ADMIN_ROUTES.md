# Everest Executive Limousine — Admin Console Route Architecture

This document provides a comprehensive map and specifications for all 12 unified administrative consoles.

## 🔒 Authentication & Access Control
- **Login Route**: `/admin/login`
- **Session**: Handled via JWT Bearer Token stored securely in `localStorage` (`eel_admin_token`) with role verification (`superadmin`, `dispatcher`, `manager`, `chauffeur`).
- **Protected Layout**: `AdminLayout.jsx` wraps all routes under `/admin/*`.

---

## 🗂️ Unified Admin Route Map

| Canonical Route | Alias / Redirect | Page Component | Description & Key Functionality | Connected API Endpoints |
| :--- | :--- | :--- | :--- | :--- |
| `/admin` | `/admin/dashboard` | `AdminDashboardPage` | Executive dispatch overview, quick metric counters, recent reservations, urgent action alerts. | `GET /api/stats`, `GET /api/bookings` |
| `/admin/bookings` | `/admin/booking-requests` | `AdminBookingsPage` | Full booking lifecycle management: status updates, flight radar verification, manual booking creation, CSV export. | `GET /api/bookings`, `POST /api/bookings`, `PATCH /api/bookings/:id`, `DELETE /api/bookings/:id`, `GET /api/bookings/export` |
| `/admin/fleet` | — | `AdminFleetPage` | Luxury fleet inventory: add/edit vehicles, rates, specs, passenger/luggage capacities, amenities. | `GET /api/fleet`, `POST /api/fleet`, `PUT /api/fleet/:id`, `DELETE /api/fleet/:id` |
| `/admin/services` | — | `AdminServicesPage` | Service offerings CMS: edit service tiers, descriptions, pricing parameters, and display order. | `GET /api/services`, `POST /api/services`, `PUT /api/services/:id`, `DELETE /api/services/:id` |
| `/admin/pricing` | — | `AdminPricingPage` | Flat-rate rules & hourly pricing schedules for regional airports and corporate routes. | `GET /api/pricing`, `POST /api/pricing`, `PUT /api/pricing/:id`, `DELETE /api/pricing/:id` |
| `/admin/airports` | — | `AdminAirportsPage` | Airport hub configurations: base rates, estimated transfer times, pickup/dropoff protocols for MDT, PHL, JFK, EWR, LGA, BWI, IAD. | `GET /api/airports`, `POST /api/airports`, `PUT /api/airports/:id`, `DELETE /api/airports/:id` |
| `/admin/service-areas` | — | `AdminServiceAreasPage` | Operational regional coverage management across PA, NY, NJ, MD, and Washington D.C. | `GET /api/service-areas`, `POST /api/service-areas`, `PUT /api/service-areas/:id`, `DELETE /api/service-areas/:id` |
| `/admin/pages` | — | `AdminPagesPage` | Dynamic CMS sections for public website pages (Hero, Why Choose Us, Experience Values). | `GET /api/pages`, `GET /api/pages/:slug`, `PUT /api/pages/:id` |
| `/admin/media` | — | `AdminMediaPage` | Media library & photo assets: upload, organize, alt-text optimization, WebP delivery. | `GET /api/media`, `POST /api/media`, `DELETE /api/media/:id` |
| `/admin/messages` | — | `AdminMessagesPage` | General client enquiries & contact form dispatch inbox: toggle read, append internal notes. | `GET /api/contact`, `PATCH /api/contact/:id`, `DELETE /api/contact/:id` |
| `/admin/activity` | — | `AdminActivityPage` | Immutable security audit trail: logins, status changes, modifications with IP & timestamp. | `GET /api/activity` |
| `/admin/settings` | — | `AdminSettingsPage` | Singleton company settings: 24/7 dispatch phone, SEO defaults, social links, notification preferences. | `GET /api/settings`, `PUT /api/settings` |

---

## 🛡️ Route Protection & Fallback
Unauthenticated requests to any `/admin/*` route automatically redirect to `/admin/login`. Once authenticated, the user is immediately routed to `/admin`.
