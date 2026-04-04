# VibeKit Studio

A full-stack web app for creating and publishing themed mini-sites.

## Tech Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Netlify Functions (Node.js)
- Database: MongoDB Atlas
- Auth: JWT + bcrypt
- Deployment: Netlify

## Local Setup

1. Clone the repo
2. Install dependencies:
   ```bash
   npm install
   cd frontend && npm install
   ```

3. Set environment variables:
   - Create a `.env` file in the root or set in Netlify dashboard:
     ```
     MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/vibekit?retryWrites=true&w=majority
     JWT_SECRET=your_secret_here
     ```

4. Initialize DB (run once):
   - `netlify dev`
   - Visit `http://localhost:8888/.netlify/functions/init-db`

5. Start development:
   ```bash
   netlify dev
   ```
   - Frontend: `http://localhost:5173`
   - Functions: `http://localhost:8888`

## API Endpoints

### Auth
- `POST /api/auth/signup` - { email, password }
- `POST /api/auth/login` - { email, password }
- `POST /api/auth/logout`

### Pages (Authenticated)
- `GET /api/pages` - List user's pages
- `POST /api/pages` - Create page
- `GET /api/pages/:id` - Get single page
- `PUT /api/pages/:id` - Update page
- `POST /api/pages/:id/publish` - Publish page
- `POST /api/pages/:id/unpublish` - Unpublish page
- `POST /api/pages/:id/duplicate` - Duplicate page

### Public
- `GET /api/public/pages/:slug` - Get published page
- `POST /api/public/pages/:slug/view` - Increment view count
- `POST /api/public/pages/:slug/contact` - Submit contact form

## Deployment

1. Push to GitHub
2. Connect to Netlify
3. Set build settings:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Set environment variables in Netlify dashboard
5. Deploy

## Test User

- Email: test@example.com
- Password: test123

## Tradeoffs + Improvements

1. Guest user fallback for quick testing, but production should require auth
2. Basic themes, could add more customization
3. No email sending for contact, just stores in DB
4. Simple slug generation, no advanced collision handling
5. No image upload, uses URLs only

Next improvements:
- Add user profile management
- Implement email notifications
- Add more theme options
- Add analytics dashboard
- Implement caching for better performance
- `GET /api/public/pages/:slug` - Get published page
- `POST /api/public/pages/:slug/view` - Increment views
- `POST /api/public/pages/:slug/contact` - Submit contact form

## Deployment

1. Push to GitHub
2. Connect to Netlify
3. Set env vars in Netlify dashboard
4. Deploy

## Features
- Theme system with 6 presets
- Live preview (mobile/tablet/desktop)
- Page builder with sections (Hero, Features, Gallery, Contact)
- Publish/unpublish pages
- View count tracking
- Contact form submissions

## Tradeoffs + Improvements
- Added guest user for dev (remove for production)
- Basic auth (add logout, password reset)
- Static themes (make dynamic with CSS vars)
- No image upload (add to Cloudinary/S3)
- Add email notifications for contact forms
- Implement dark mode toggle
- Add skeleton loaders and micro-interactions