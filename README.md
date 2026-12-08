# My Home Bhooja - Interactive 3D Real Estate Experience

## Where luxury meets the skyline.

Developed for the Olentra Technologies internship assignment.

An interactive real estate platform that allows visitors to explore a residential tower, select floors, discover apartments, experience virtual room tours and request property viewings.

This is an unofficial educational demonstration and is not affiliated with My Home Group. Property data, building geometry and floor plans are illustrative.

## Features

- Interactive rotatable 3D residential building
- 12 selectable floors with real-time highlighting
- 48 illustrative apartments
- Apartment availability and information cards
- Dynamic 2 BHK and 3 BHK floor plans
- Attached bathrooms and furnished layouts
- Interactive 360-degree room tours
- Living room and bedroom switching
- Day, sunset and night lighting modes
- Responsive premium website design
- Real SMTP booking emails
- Unique booking reference numbers
- Input validation and rate limiting
- Loading, success and error indicators

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS and CSS |
| 3D Building | Three.js, React Three Fiber, Drei |
| Virtual Tours | Three.js |
| Floor Plans | Dynamic SVG |
| Backend | Bun and Elysia |
| Email | Nodemailer and Gmail SMTP |
| Version Control | Git and GitHub |

## Architecture

Visitor -> Next.js Frontend -> Bun/Elysia REST API -> Nodemailer -> Gmail SMTP -> Administrator Inbox

The frontend manages building interactions, floor selection, apartment plans and virtual tours.

The backend validates booking requests, checks apartment availability, applies rate limits and sends real emails through authenticated SMTP.

## Project Structure

    frontend/
      public/
        images/
        tours/
      src/
        app/
        components/
          building-scene.tsx
          floor-view.tsx
          apartment-plan.tsx
          room-tour.tsx
          booking-form.tsx
        lib/
          apartments.ts
    backend/
      index.ts
      package.json
      .env.example
    README.md
    .gitignore

## Local Setup

### Prerequisites

- Node.js
- npm
- Bun
- Git
- Gmail account with an app password

### Frontend

    cd frontend
    npm install
    npm run dev

Frontend: http://localhost:3000

### Backend

    cd backend
    bun install

Create a .env file using .env.example as a template.

    bun run local.ts

Backend: http://localhost:4000

Health check: http://localhost:4000/health

## Environment Variables

### Backend

| Variable | Purpose |
|---|---|
| PORT | Backend port |
| SMTP_HOST | SMTP hostname |
| SMTP_PORT | SMTP port |
| SMTP_USER | Sender email |
| SMTP_PASS | Google app password |
| BOOKING_EMAIL | Administrator recipient |
| FRONTEND_URL | Allowed frontend origin |

### Frontend

| Variable | Purpose |
|---|---|
| NEXT_PUBLIC_BOOKING_API_URL | Backend API base URL |

Never commit actual credentials or environment secrets.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Backend information |
| GET | /health | Server health check |
| POST | /api/book-viewing | Send viewing request |

## Security

- Environment variables for SMTP credentials
- TLS-encrypted SMTP communication
- Restricted browser origins using CORS
- Backend input validation
- Apartment availability validation
- Fixed email recipient
- Basic in-memory rate limiting
- Request size restrictions
- Generic client-facing error responses
- Git exclusions for sensitive files

## Assets and Attribution

### 3D Building

Original procedural geometry created using Three.js and React Three Fiber.

### Floor Plans

Original dynamic SVG illustrations.

### Living Room Panorama

Cayley Interior by Greg Zaal, Poly Haven.
License: CC0.

https://polyhaven.com/a/cayley_interior

### Bedroom Panorama

Hotel Room by Greg Zaal, Poly Haven.
License: CC0.

https://polyhaven.com/a/hotel_room

### Homepage Photograph

Anderson Wei, Pexels.
Photo ID: 32642370.

https://www.pexels.com/photo/32642370/

License: https://www.pexels.com/license/

Images are representative and do not depict verified My Home Bhooja properties.

## Performance

- Optimized WebP images
- Procedural 3D geometry
- Dynamic component loading
- Panorama rendering only when required
- Responsive layouts

## Testing

- TypeScript compilation passed
- ESLint checks passed
- Next.js production build passed
- Local SMTP authentication verified
- Local backend email delivery verified
- Website booking submission verified

## Production Build

    cd frontend
    npx tsc --noEmit
    npx eslint src
    npm run build

## Deployment

Frontend: Vercel.

Backend: Vercel using Bun 1.x and Elysia.

Configure all required backend environment variables securely.

Set FRONTEND_URL to the deployed frontend origin.

Set NEXT_PUBLIC_BOOKING_API_URL before building the frontend.

Verify the health endpoint and SMTP email delivery after deployment.

## Design Decisions

- Procedural geometry reduces external asset requirements.
- Dynamic SVG plans allow apartment-specific layouts.
- WebP images improve loading performance.
- Separate frontend and backend improve maintainability.
- No database is required for demonstration inventory.
- No mandatory login ensures frictionless exploration.

## Current Limitations

- Property inventory is illustrative.
- Architectural drawings are not construction plans.
- Rate limits reset when the backend restarts.
- Viewing requests are enquiries, not confirmed reservations.
- Automatic visitor confirmation emails are not implemented.
- Rate limits are instance-local in the serverless deployment.

## AI Assistance

AI tools were used for development, debugging, design and documentation as permitted by the assignment.

## Developer

Anudeep Reddy

Developed for the Olentra Technologies internship assignment.


## Live Deployment

- Website: https://myhome-bhooja-3d-kx2r.vercel.app
- Backend: https://myhome-bhooja-3d.vercel.app
- Health Check: https://myhome-bhooja-3d.vercel.app/health

## Production Verification

- Frontend deployed successfully on Vercel.
- Backend deployed successfully using Bun 1.x.
- Production health endpoint verified.
- Live SMTP acceptance verified.
- Frontend-to-backend booking submission verified.
- CORS configured for the production frontend.
- SMTP credentials excluded from the repository.

