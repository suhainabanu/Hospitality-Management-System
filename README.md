# SOCIOSTAY — Hospitality Management System

A full-stack mini hospitality operations system built with **React + Vite + Tailwind CSS**, **Django REST Framework**, **JWT authentication**, and **SQLite3**. The UI follows the premium navy/teal design in the supplied reference.

## Implemented modules
- Dashboard: live property, room, guest, reservation, revenue, arrival/departure and occupancy figures; recent reservation list.
- Properties: create, view, edit, search and delete property records.
- Rooms: manage room inventory, category, property, floor, capacity, tariff and room status.
- Guests: maintain guest contact information and notes.
- Reservations: create/update/cancel reservations; API validates checkout dates and prevents overlapping bookings for the same room.
- Payments: record payment method, amount, transaction reference and payment status against a reservation.
- Reports: operational metrics and CSV export.
- Authentication: JWT login and refresh endpoints. ADMIN/MANAGER roles can write; authenticated STAFF users are read-only.
- Django Admin: full administrative access to registered models.

## Backend setup (Windows PowerShell)
```powershell
cd backend
py -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py makemigrations accounts properties rooms guests bookings payments
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
Backend: http://127.0.0.1:8000/  | Admin: http://127.0.0.1:8000/admin/

## Frontend setup (open a second terminal)
```powershell
cd frontend
npm install
npm run dev
```
Frontend: http://localhost:5173/  | Sign-in: http://localhost:5173/login

## First-time data setup
1. Start Django and open `/admin/`.
2. Sign in with the superuser created above.
3. Add room categories (e.g. Standard, Deluxe, Suite) under **Room categories**.
4. Add a property, then rooms linked to that property and category.
5. Create guest records, reservations and payments. Return to the React app and sign in with the same Django account.

## API
- `POST /api/token/` — `{ "username": "...", "password": "..." }`
- `POST /api/token/refresh/`
- `/api/properties/`, `/api/rooms/`, `/api/categories/`, `/api/guests/`, `/api/reservations/`, `/api/payments/`
- `/api/dashboard/summary/`

Protected API calls require `Authorization: Bearer <access_token>`. The frontend stores the access/refresh tokens in browser local storage. For a production deployment, use HTTPS, secure token storage/cookie strategy, environment-based secrets, database backups, audit logging, stronger property-level tenant isolation, automated tests and transaction-safe booking conflict protection. SQLite is suitable for this assignment prototype; PostgreSQL is recommended for production concurrency.

## Notes
- Room categories are maintained through Django Admin in this version.
- Payment records are manual records only; no payment gateway is connected.
- Email/SMS notifications and OTA/channel-manager integrations are not connected.
- Run the migration commands whenever you add/change Django models.
