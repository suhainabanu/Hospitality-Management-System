# SOCIOSTAY API reference
All endpoints below require a JWT access token except token obtain/refresh. Base URL: `http://127.0.0.1:8000/api/`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `token/` | Obtain access and refresh tokens |
| POST | `token/refresh/` | Refresh access token |
| GET/POST | `properties/` | List/create properties |
| GET/PATCH/DELETE | `properties/{id}/` | Retrieve/update/delete property |
| GET/POST | `rooms/` | List/create rooms |
| GET/PATCH/DELETE | `rooms/{id}/` | Retrieve/update/delete room |
| GET/POST | `categories/` | List/create room categories |
| GET/POST | `guests/` | List/create guests |
| GET/PATCH/DELETE | `guests/{id}/` | Retrieve/update/delete guest |
| GET/POST | `reservations/` | List/create reservations |
| GET/PATCH/DELETE | `reservations/{id}/` | Retrieve/update/delete reservation |
| GET/POST | `payments/` | List/create payment records |
| GET/PATCH/DELETE | `payments/{id}/` | Retrieve/update/delete payment |
| GET | `dashboard/summary/` | Dashboard metrics and recent reservations |

Write access is limited to ADMIN and MANAGER roles (and Django superusers). STAFF role is read-only.
