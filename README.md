# NeoMart

NeoMart is a full-stack e-commerce application with a customer storefront and an
admin dashboard. It is built with React, Express, and MongoDB, with Razorpay
payments and Cloudinary image storage.

## Features

- Customer signup/login, product browsing, filtering, and product details
- Shopping cart, checkout, order history, and profile management
- Razorpay checkout and payment verification
- Product reviews and delivery-pincode validation
- Admin product and order management, settings, and sales analytics
- Cloudinary-backed product and profile image uploads
- Responsive interface with light/dark themes

## Tech stack

| Area | Technologies |
| --- | --- |
| Frontend | React 19, Vite, React Router, Redux Toolkit, Tailwind CSS |
| Backend | Node.js, Express, Mongoose, MongoDB, JWT |
| Integrations | Razorpay, Cloudinary |
| Hosting | Vercel (frontend), Render (API), MongoDB Atlas (database) |

## Repository layout

```text
NeoMart/
├── BACKEND/       Express API and database models
└── FRONTEND/      React storefront and admin dashboard
```

## Run locally

### Requirements

- Node.js 20 or newer and npm
- A MongoDB database
- Cloudinary credentials for image uploads
- Razorpay test credentials for checkout

### Configure environment

Copy `BACKEND/.env.example` to `BACKEND/.env` and
`FRONTEND/.env.example` to `FRONTEND/.env`. Fill in the required values; never
commit either `.env` file.

The backend reads these variables:

| Variable | Purpose |
| --- | --- |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign authentication tokens |
| `CLOUD_NAME`, `API_KEY`, `API_SECRET` | Cloudinary credentials |
| `CLOUD_FOLDER` | Cloudinary folder for uploaded images |
| `RAZORPAY_KEY`, `RAZORPAY_SECRET` | Razorpay server credentials |
| `FRONTEND_URL` | Allowed browser origin for CORS |
| `PORT` | Local port; the hosting platform provides this in production |
| `DELIVERY_ALL_PINCODES` | Optional testing override; keep `false` in production |

The frontend reads `VITE_API_URL` and `VITE_RAZORPAY_KEY`. Set
`VITE_API_URL` to the API base URL ending in `/api/v1`. Only the Razorpay
**public key ID** belongs in the frontend; do not expose server secrets through
`VITE_` variables.

### Install and start

In one terminal:

```bash
cd BACKEND
npm install
npm run dev
```

In a second terminal:

```bash
cd FRONTEND
npm install
npm run dev
```

The Vite development server prints the local frontend URL. The backend listens
on port `4000` by default.

## Deploy

1. Create a MongoDB Atlas database and configure its network access for the
   backend host.
2. Deploy `BACKEND` as a Node web service on Render. Use `npm ci` as the build
   command and `npm start` as the start command. Set the backend environment
   variables from `BACKEND/.env.example`; set `FRONTEND_URL` to the deployed
   frontend origin.
3. Deploy `FRONTEND` on Vercel with `FRONTEND` as the root directory,
   `npm run build` as the build command, and `dist` as the output directory.
   Set `VITE_API_URL` to `https://<your-api-host>/api/v1` and
   `VITE_RAZORPAY_KEY` to the public Razorpay key ID.
4. Redeploy the backend after setting `FRONTEND_URL`. Use Razorpay test keys
   until the complete checkout flow has been verified.

Free hosting plans may sleep when idle and have usage limits; expect a cold
start on the first request after inactivity. The frontend also loads an
externally hosted support-widget script from `FRONTEND/index.html`; verify that
the widget configuration and its privacy terms are appropriate for your
deployment.

## Quality checks

```bash
cd FRONTEND
npm run lint
npm run build
```

## Repository owner

[ayush-8839](https://github.com/ayush-8839)

## License

No license file is currently included. Add a license if you want to grant
others permission to reuse or distribute this project.
