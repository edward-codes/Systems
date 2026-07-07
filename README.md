# SAMS — Smart Appointment Management System

A React + Vite + Tailwind enterprise appointment system built for Tanzanian
organizations: multi-department scheduling, multi-level approvals, visitor
management, calendar, and reports. Runs entirely on mock data stored in
`localStorage` — no backend needed to try it, and structured so you can wire
it up to Supabase later.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## First run

There is no fake/demo data. The app starts completely empty:

1. Open the app → you'll land on the login screen
2. Click **"Create the first admin account"** — the first person to
   register automatically becomes **Super Admin**
3. From then on, everyone else registers with **Register** and picks their
   own role/department
4. Book real appointments, register real visitors — everything you see is
   data you entered

## Turn on real email confirmations

By default, appointment status changes (approve/decline/reschedule) are
logged to the browser console only. To make SAMS send an actual email the
moment a request is approved or declined:

1. Create a free account at **[emailjs.com](https://www.emailjs.com/)**
2. Add an **Email Service** (e.g. connect your Gmail) → copy the **Service ID**
3. Create an **Email Template** with a subject/body using these variables:
   `{{to_name}}`, `{{to_email}}`, `{{appointment_title}}`, `{{status}}`,
   `{{appointment_date}}`, `{{notes}}` → copy the **Template ID**
4. Go to **Account → General** → copy your **Public Key**
5. In the project folder, copy `.env.example` to `.env` and fill in the three values:
   ```
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
   ```
6. Restart `npm run dev`

Once configured, every time someone in **Approvals** clicks Approve, Decline,
or Suggest new time, the requester gets a real email at the address they
entered when booking — and you'll see a green confirmation toast in the app
telling you it was sent.

## What's included

- **Login** — email/password, demo-account quick fill, show/hide password
- **Dashboard** — today's appointments, pending approvals, department chart, status pie chart
- **Appointments** — filterable/searchable list with status badges
- **New Appointment** — full booking form (department, host, type, date/time, priority, notes)
- **Approvals** — approve / suggest new time / decline workflow queue
- **Calendar** — month grid with color-coded appointments
- **Visitors** — register, check in/out, visit history
- **Departments** — per-department stats
- **Reports** — filter by department/status, export CSV, print to PDF
- **Notifications** — activity feed
- **Settings** — company info, language (English/Kiswahili), notification channels
- **Profile** — edit your own details

## Connecting to Supabase (next step)

Right now `src/context/AuthContext.jsx` and `src/context/AppDataContext.jsx`
read/write `localStorage`. To go live:

1. `npm install @supabase/supabase-js`
2. Create `src/services/supabase.js`:
   ```js
   import { createClient } from "@supabase/supabase-js";
   export const supabase = createClient(
     import.meta.env.VITE_SUPABASE_URL,
     import.meta.env.VITE_SUPABASE_ANON_KEY
   );
   ```
3. Replace the `login`, `addAppointment`, `updateAppointmentStatus`,
   `addVisitor`, and `checkOutVisitor` functions in the two context files
   with Supabase calls (`supabase.auth.signInWithPassword`,
   `supabase.from("appointments").insert(...)`, etc.) — the rest of the app
   (all pages/components) won't need to change since they only consume the
   context.
4. Add tables matching `src/data/seed.js`: `users`, `appointments`,
   `visitors`, plus `roles`, `departments`, `notifications`, `holidays` for
   the fuller spec.

## Project structure

```
src/
├── context/          AuthContext (login/register), AppDataContext (swap for Supabase later)
├── services/          emailService.js — real email via EmailJS
├── data/seed.js       Departments, roles, status colors (no fake people/data)
├── components/        Sidebar, Topbar, Layout, StatusBadge, UI primitives
├── pages/              One file per screen, including Register.jsx
├── App.jsx            Routes
└── main.jsx           Entry point
```

## Troubleshooting

If Vite says it can't resolve an import, check for these exact things:
- File name casing matches the import exactly (`Login.jsx`, not `login.jsx`)
- The file is inside `src/pages/` or `src/components/` as imported
- You restarted `npm run dev` after adding a brand-new file
