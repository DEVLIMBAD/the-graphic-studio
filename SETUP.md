# The Graphic Studio — Setup Guide

## What's built so far

- **Home page** — hero, category tiles, featured products, services grid
- **Shop page** (`/shop`) — full catalog with category filtering
- **Product detail page** (`/shop/[slug]`) — image gallery, price, personalization form, Add to Cart / Buy Now
- **Cart page** (`/cart`) — review items, edit quantity, remove, see total
- **Checkout page** (`/checkout`) — shipping address, Card/UPI/COD payment selection, Razorpay integration
- **Order confirmation page** — order summary, proof-approval messaging
- **Services** (`/services`) — listing + individual detail pages for all 7 services
- **Request a Quote** (`/request-quote`) — custom service inquiry form with reference image upload
- **About Us** (`/about`) and **Contact** (`/contact`) pages
- **Admin Panel** (`/admin`) — fully functional:
  - Login (protected by middleware — all `/admin/*` routes redirect to login if not authenticated)
  - Dashboard with live stats (orders, revenue, pending proofs, new quotes)
  - Product manager — add/edit/delete, multi-image upload to Cloudinary, configurable personalization fields per product, draft/active visibility toggle
  - Order manager — view full order + personalization details, advance status through the proof-approval workflow (Pending → Proof Sent → Proof Approved → Printing → Shipped → Delivered), add tracking numbers
  - Quotes & Messages inbox — view custom service requests and contact form submissions, update quote status
- Full payment flow: Razorpay order creation, signature verification (server-side, cryptographically secure), COD order path
- Database models: Products, Orders, Quote Requests, Contact Messages, Admin Users

## Nothing left from the original feature list
Every piece from the original plan — storefront, cart, checkout, payments, services, custom quote flow, about, contact, and admin panel — is now built. From here it's about plugging in your real credentials, adding your products, and testing the live flow.

## Run it locally

### 1. Install dependencies
```bash
cd the-graphic-studio
npm install
```

### 2. Set up free accounts (15 minutes total)

**MongoDB Atlas** (database — free forever tier)
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create a free M0 cluster
3. Create a database user (Database Access → Add New Database User)
4. Allow access from anywhere (Network Access → Add IP → 0.0.0.0/0) for now
5. Click "Connect" → "Drivers" → copy the connection string

**Cloudinary** (image hosting — free tier, 25GB)
1. Go to https://cloudinary.com and sign up
2. Your Cloud Name, API Key, and API Secret are on your Dashboard home page

**Razorpay** (payments — Card + UPI + COD)
1. Go to https://dashboard.razorpay.com/signup
2. Use **Test Mode** keys first (Settings → API Keys → Generate Test Key)
3. Switch to Live keys only after your KYC/business verification is approved

### 3. Configure environment variables
```bash
cp .env.example .env.local
```
Open `.env.local` and paste in your real credentials from step 2.

Generate a NextAuth secret:
```bash
openssl rand -base64 32
```
Paste the output as `NEXTAUTH_SECRET`.

### 4. Create your first admin user
Once your `.env.local` has a real `MONGODB_URI`, run:
```bash
node scripts/create-admin.js "Your Name" "you@example.com" "your-password"
```
This creates one admin account directly in your database. Use these
credentials to log in at **http://localhost:3000/admin/login**.

You can run this script again with different details to add more admin
users later — there's no limit, just no public signup page (by design,
since only you should be able to create admin accounts).

### 5. Run the dev server
```bash
npm run dev
```
Visit http://localhost:3000

### Testing payments
With Razorpay **Test Mode** keys, use these test credentials at checkout:
- **Test card**: 4111 1111 1111 1111, any future expiry, any CVV
- **Test UPI**: success@razorpay (always succeeds) or failure@razorpay (always fails)
No real money moves in test mode.

## Notes
- Fonts (Cormorant Garamond, Jost) are self-hosted via `@fontsource` — no dependency on Google Fonts servers at runtime.
- Add your products at `/admin/products/new` after logging in. Each product can have its own personalization fields (Bride Name, Date, Venue, etc.) — use "Add Wedding Card Preset" for the common four, or build custom fields for invitations/business cards.
- New products default to "Draft" and won't show in the public Shop until you toggle Visibility to "Active" (or use "Save & Publish").
- Orders move through: Pending → Proof Sent → Proof Approved → Printing → Shipped → Delivered. Send the customer their proof by email yourself (outside the system, for now) before marking "Proof Sent" in the admin panel.
