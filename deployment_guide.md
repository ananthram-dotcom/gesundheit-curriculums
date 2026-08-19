# Gesundheit Deployment & $0 Hosting Guide

This project is configured for **100% free hosting** using **Vercel** (Frontend), **Render / Railway** (Backend Express API), and **MongoDB Atlas** (Database M0 Free Tier).

---

## 1. Database Setup: MongoDB Atlas (M0 Free Tier - $0/mo)

1. Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register).
2. Create a **Free M0 Shared Cluster** (choose AWS or GCP region nearest to your users).
3. Under **Database Access**, create a database user (e.g., `gesundheit_admin` with password).
4. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere for cloud deployment).
5. Click **Connect -> Drivers -> Node.js** and copy your connection string:
   `mongodb+srv://<username>:<password>@cluster0.xxx.mongodb.net/gesundheit?retryWrites=true&w=majority`

---

## 2. Backend Deployment: Render ($0/mo)

1. Push your repository to **GitHub**.
2. Log into [Render.com](https://render.com) and click **New + -> Web Service**.
3. Connect your GitHub repository and select the `server/` directory as Root Directory.
4. Set the build & start commands:
   - **Build Command**: `npm install`
   - **Start Command**: `node index.js`
5. Under **Environment Variables**, add:
   - `NODE_ENV` = `production`
   - `PORT` = `5000`
   - `MONGODB_URI` = `<Your MongoDB Atlas Connection String>`
   - `GEMINI_API_KEY` = `<Your Google Gemini API Key>` (Get free at https://aistudio.google.com)
   - `CLIENT_URL` = `https://your-frontend-domain.vercel.app`
6. Click **Deploy**. Copy your Render backend URL (e.g., `https://gesundheit-api.onrender.com`).

---

## 3. Frontend Deployment: Vercel ($0/mo)

1. Log into [Vercel](https://vercel.com) and click **Add New -> Project**.
2. Select your GitHub repository.
3. Configure Project Settings:
   - **Framework Preset**: Vite
   - **Root Directory**: `client`
4. Under **Environment Variables**, add:
   - `VITE_API_BASE_URL` = `https://gesundheit-api.onrender.com/api`
5. Click **Deploy**. Vercel will build and launch your site live!

---

## 4. Local Development

To run locally with hot-reloading:

```bash
# Terminal 1: Backend
cd server
npm install
npm run dev

# Terminal 2: Frontend
cd client
npm install
npm run dev
```

Visit `http://localhost:5173` to explore the application locally!
