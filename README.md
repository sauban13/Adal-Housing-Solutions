# ADAL Housing Solutions — Interior Works & Showroom Portfolio

**Tagline:** *Where Ideas Become Reality*

**100% PVC & uPVC** interior design portfolio, scope planner, and showroom lead-capture web application inspired by DesignCafe's modern conversion-focused layout and styled in ADAL Housing Solutions' obsidian navy & brushed metallic gold brand identity. All pricing is shown as **Price varies with site measurements**.

- **GitHub Pages Live Site:** https://sauban13.github.io/Adal-Housing-Solutions/
-

> **Note:** GitHub Pages hosts the Angular frontend as a static site (with automatic fallback data in `frontend/src/app/services/static-data.ts` so every page, gallery filter, project modal, and Scope Planner works seamlessly online). When running locally with Spring Boot (`localhost:8080`), the app connects directly to the Java REST API and H2 database.

## Business & Showroom Info
- **Name:** ADAL Housing Solutions
- **Address:** Old Purulia Road, Road No. 2 West, Opposite Madina Garden, Mango, Jamshedpur, Jharkhand 831012
- **Phone / WhatsApp:** `+91 96935 52231`
- **Google Maps Link:** https://share.google/JpjJElP2dCv9p6vAh
- **Working Hours:** Monday–Thursday & Saturday–Sunday: 10:30 AM – 8:00 PM | Friday: Closed

*(Editable anytime inside `backend/src/main/resources/application.properties`.)*

---

## Tech Stack
- **Backend:** Spring Boot 3.3.5, Java 17, Spring Data JPA, Jakarta Validation, persistent H2 file DB (`./backend/data/adaldb`)
- **Frontend:** Angular 19 (Standalone Components, Signals, Router, HttpClient), TypeScript 5.7, responsive custom CSS design tokens
- **Media:** Official uploaded ADAL logo + 10 custom-generated luxury residential interior photographs in `frontend/public/images/`

---

## How to Run Locally

### Option 1: One-click (Windows)
Double-click `start-all.bat` in the project root.

### Option 2: Separate Terminals

**1. Start Spring Boot Backend (Port 8080)**
```bash
cd backend
mvn spring-boot:run
```
- API base URL: `http://localhost:8080/api`
- H2 DB Console: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:file:./data/adaldb`, user: `sa`, empty password)

**2. Start Angular Frontend (Port 4200)**
```bash
cd frontend
npm install
npm start
```
The dev server uses `proxy.conf.json` to forward `/api/**` requests to `http://localhost:8080`.
Open **http://localhost:4200** in your browser.

---

## Pages / Routes
| Route | Description |
| --- | --- |
| `/` | Home — Hero carousel with inline lead form, stats bar, room-by-room categories, filterable portfolio, live cost estimator, 5-step process, material studio swatches, testimonials & showroom CTA |
| `/portfolio` | Full searchable & filterable portfolio gallery with detailed project modal |
| `/estimator` | Dedicated interactive interior cost estimator backed by `POST /api/estimate` |
| `/showroom` | Jamshedpur showroom info, working hours, embedded map, direct Google Maps pin & booking form |
| `/inquiries` | Showroom Leads Portal to inspect, update status (`NEW` / `CONTACTED` / `SITE_VISIT_SCHEDULED` / `CLOSED`), or remove saved inquiries |

---

## REST API Endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/projects?category=&q=&featured=` | Filter/search portfolio projects |
| `GET` | `/api/projects/{id}` | Fetch single project details |
| `GET` | `/api/categories` | Room-by-room showcase categories |
| `GET` | `/api/materials` | Material & finish swatches |
| `GET` | `/api/testimonials` | Client testimonials |
| `GET` | `/api/showroom` | Showroom contact info, hours & map link |
| `GET` | `/api/summary` | Homepage trust/summary metrics |
| `POST` | `/api/estimate` | Compute itemized INR interior cost estimate |
| `POST` | `/api/inquiries` | Save a consultation / quote lead |
| `GET` | `/api/inquiries` | List all saved leads |
| `PATCH` | `/api/inquiries/{id}/status` | Update a lead's workflow status |
| `DELETE` | `/api/inquiries/{id}` | Delete a lead |

##ARCHITECTURE
<img width="6052" height="6800" alt="sauban13-adal-housing-solutions-diagram" src="https://github.com/user-attachments/assets/c6b95287-8365-468a-b9dc-1c1f91034b8a" />

