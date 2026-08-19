import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import apiRoutes from './routes/api.js';

import Product from './models/Product.js';
import { initialProducts } from './seed/productsData.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB if URI is provided
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/gesundheit';

mongoose.connect(MONGODB_URI, {
  serverSelectionTimeoutMS: 3000,
  family: 4
})
.then(async () => {
  console.log('✅ Connected to MongoDB Database successfully.');
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(initialProducts);
      console.log(`🌱 Automatically seeded ${initialProducts.length} photography curriculums into MongoDB.`);
    }
  } catch (seedErr) {
    console.log('Product check completed.');
  }
})
.catch(err => console.log('ℹ️ MongoDB connection not available. Operating with zero-config in-memory data store.'));

// Mount API Routes
app.use('/api', apiRoutes);

// Server-Generated sitemap.xml for SEO
app.get('/sitemap.xml', (req, res) => {
  const baseUrl = process.env.CLIENT_URL || 'https://gesundheit-photo.vercel.app';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/shop</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${baseUrl}/contact</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/privacy</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.5</priority>
  </url>
</urlset>`;
  res.header('Content-Type', 'application/xml');
  res.send(xml);
});

// Server-Generated robots.txt for SEO
app.get('/robots.txt', (req, res) => {
  const baseUrl = process.env.CLIENT_URL || 'https://gesundheit-photo.vercel.app';
  const content = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${baseUrl}/sitemap.xml`;
  res.header('Content-Type', 'text/plain');
  res.send(content);
});

// Serve frontend build static files in production if available
const clientBuildPath = path.join(__dirname, '../client/dist');
app.use(express.static(clientBuildPath));

app.get('*', (req, res) => {
  if (req.path.startsWith('/api') || req.path === '/sitemap.xml' || req.path === '/robots.txt') {
    return res.status(404).json({ error: 'Endpoint not found' });
  }
  const indexPath = path.join(clientBuildPath, 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      res.send('Gesundheit API Server is running. Frontend client available at http://localhost:5173');
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Gesundheit Express REST API server running on port ${PORT}`);
});
