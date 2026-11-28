# Digital Passport — polished frontend

A React + Vite frontend for the Digital Passport platform concept: a connected space for users, technical startups and institutions across **Digital, Mechanical and Electrical** domains.

## What is included

- Public landing page with project story, domain cards, process overview, startup onboarding section and generated innovation-lab imagery.
- Warm neutral visual identity: ivory, beige, sand, terracotta, muted olive and charcoal, with a persistent light/dark toggle.
- Role-based demo workspaces: User, Startup, Government / Organization and Admin.
- User issue-description form with backend AI endpoint integration and a clearly labelled demo fallback.
- Startup directory with search, domain filter and `GET /startups` integration.
- Request tracking with `GET /requests` integration and sample fallback records.
- Request creation through `POST /requests`.
- Login integration through `POST /auth/login`.
- Shared Axios API client with JWT bearer-token interceptor and endpoint helpers for messages, reviews, invitations and admin verification.
- Google Forms embed slot for partner/startup registration.
- Responsive desktop, tablet and mobile layouts.

## Run locally

1. Install Node.js LTS.
2. Extract the ZIP and open the `digital_passport_frontend` folder in VS Code.
3. Open a terminal in that folder:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env` (PowerShell):

   ```powershell
   Copy-Item .env.example .env
   ```

5. Start the dev server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite (usually `http://localhost:5173`).

To verify a production build:

```bash
npm run build
```

## Google Forms integration

The frontend includes a partner onboarding card that can embed a Google Form.

1. Create a Google Form for startup/partner onboarding.
2. In Google Forms, choose **Send → Embed HTML**.
3. Copy the URL inside the iframe's `src` attribute (not the whole iframe code).
4. Paste it into `.env` as `VITE_GOOGLE_FORM_EMBED_URL`.
5. Paste the public responder URL into `VITE_GOOGLE_FORM_URL`.
6. Restart `npm run dev` after changing `.env`.

Example format (replace with your actual form URL):

```env
VITE_GOOGLE_FORM_EMBED_URL=https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true
VITE_GOOGLE_FORM_URL=https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform
```

No Google account credentials or private API keys belong in this frontend. If you need to read form responses or synchronise submissions into MongoDB, use Google Forms API / Google Sheets API from a secure backend service with server-side credentials. The browser iframe is for collecting responses; it is not a privileged Google Forms API client.

## Backend API configuration

Set `VITE_API_URL` in `.env` to the Express backend base URL, for example:

```env
VITE_API_URL=http://localhost:5000/api
```

The frontend currently calls or provides helpers for these backend routes:

| Feature | Method | Endpoint | Expected purpose |
|---|---|---|---|
| Login | POST | `/auth/login` | Return `{ token, user }` |
| AI issue understanding | POST | `/ai/analyze-issue` | Return domain/category/summary/guidance |
| Startup directory | GET | `/startups` | Return startup profiles; optional `domain` and `search` query params |
| Create service request | POST | `/requests` | Create a request with `startupId` and message |
| List requests | GET | `/requests` | Return role-filtered requests |
| Update request status | PATCH | `/requests/:id/status` | Update Pending / In Progress / Completed |
| Conversations | GET/POST | `/messages` | List or send request-linked messages |
| Reviews | POST | `/reviews` | Accept reviews only for completed requests |
| Invitations | GET/POST | `/invitations` | List or create organisation invitations |
| Admin verification | GET | `/admin/verifications` | Return profiles awaiting review |
| Admin decision | PATCH | `/admin/verifications/:id` | Approve, reject or request more information |

The endpoint helper methods are in `src/services/api.js`. The demo login and fallback data are only for UI preview; they are not real authentication, AI analysis or saved records.

## Security and integration notes

- Keep Gemini, Google, MongoDB and JWT secrets in backend environment variables only. Never add them to `VITE_*` variables.
- Configure CORS on the Express backend for the frontend development origin.
- Backend middleware must validate JWT and role permissions for every protected route. Hiding a button in React is not access control.
- The demo directory and request arrays are sample records, not verified real-world startups.
- AI guidance is preliminary. Do not provide do-it-yourself instructions for hazardous electrical or mechanical work; direct users to qualified professionals.

## Main structure

```text
src/
  components/       Layout, ProtectedRoute, StartupCard, ThemeToggle, GoogleFormEmbed
  context/          AuthContext, ThemeContext
  data/             demoData.js
  pages/            Landing, Login, Dashboard, Directory, Requests, GenericPage
  services/         api.js
  App.jsx
  index.css
public/
  images/            innovation-lab.png
```

## Expanded content and interaction polish

The landing page now includes fuller explanations for each technical domain, a four-stage service journey, separate role descriptions for users/startups/institutions, trust and transparency principles, project FAQs, and contextual helper text beside key actions. Cards and buttons use restrained hover/focus states while retaining the existing ivory, beige, terracotta, olive and charcoal theme. The additional copy is intended to explain the platform concept clearly during a project demonstration; it does not imply that demo metrics or placeholder records are live production data.
