# Buildnxt.com Client Demo

Production-style MVP frontend demo for Buildnxt.com, India's digital hub for construction manpower, materials, rentals, engineers, contractors, builders, and plots.

This is a client presentation build with mock data, a visible Demo Mode badge, and no paid API dependency.

## How to Run

This demo is dependency-free. Open `index.html` directly in a browser, or run a small local server from this folder:

```powershell
python -m http.server 4173
```

Then open:

```text
http://localhost:4173
```

If port `4173` is already occupied, use another available port:

```powershell
python -m http.server 8080
```

## Demo Login

- Enter any valid Indian-style 10 digit mobile number starting with 6, 7, 8, or 9.
- Demo OTP: `123456`
- No SMS is sent and no paid API key is required.
- Demo support placeholder: `+91 90000 00000`

## Feature List

- Mobile-first landing page with Buildnxt.com branding.
- Hire / Buy and Work / Sell journeys.
- OTP verification flow.
- Role selection for Builder, Contractor, Project Manager, Labour, Engineer, Plot Owner, Supplier, and Rental Provider.
- Short role-specific onboarding forms.
- Demo location detection placeholder.
- Role-specific geo dashboard with map pins, filters, status toggle, and action cards.
- Floating call and WhatsApp support actions with a sample support number.
- Demo Mode badge across the app.
- Footer: `Buildnxt.com — Construction Network Platform`.
- Mock loading, success, empty, and interactive states.
- Map and list fallback states for future backend data.

## Demo Limitations

- All data is mock data stored in the frontend.
- OTP is hardcoded to `123456`.
- Location detection is a demo placeholder and does not request GPS permission.
- Call and WhatsApp actions are presentation links or mock interactions.
- Uploaded resume files are not stored or sent anywhere.
- There is no backend, database, authentication service, payment flow, or admin console in this demo.
- Map visuals are CSS-based and do not use Google Maps yet.

## Next Production Steps

1. Add real authentication with OTP provider integration.
2. Add backend APIs for profiles, requirements, leads, and dashboard matching.
3. Add GPS permission flow, reverse geocoding, distance calculation, and map provider integration.
4. Add lead verification, moderation, spam protection, and role-based trust scoring.
5. Add CRM/admin workflows for client operations.
6. Add WhatsApp Business templates, call tracking, analytics, and notification journeys.
7. Add payment/subscription plans if required for suppliers, contractors, and rental providers.
8. Add automated tests, accessibility checks, and production build deployment.

## Suggested Client Demo Flow

1. Start on the landing page and show the two main CTAs.
2. Choose `I Want to Hire / Buy`.
3. Enter a mobile number and OTP `123456`.
4. Select Builder and submit the quick profile.
5. Show the geo dashboard with nearby labour, suppliers, and rental providers.
6. Repeat with Labour, Supplier, Rental Provider, Engineer, or Plot Owner to show role-specific dashboards.
