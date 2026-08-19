import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Product from './models/Product.js';
import Contact from './models/Contact.js';
import { initialProducts } from './seed/productsData.js';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

async function verifyCloudCredentials() {
  console.log('\n==================================================');
  console.log('⚡ TESTING LIVE CLOUD CREDENTIALS (.env)');
  console.log('==================================================\n');

  const mongoUri = process.env.MONGODB_URI;
  const geminiKey = process.env.GEMINI_API_KEY;

  // 1. Test MongoDB Atlas Connection & Auto-Seeding
  console.log('Connecting to MongoDB Atlas database...');
  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 8000,
      family: 4
    });
    console.log('✅ MongoDB Atlas Connection: SUCCESSFUL!');
    
    // Count & auto-seed products if empty
    let count = await Product.countDocuments();
    if (count === 0) {
      const seeded = await Product.insertMany(initialProducts);
      console.log(`🌱 Auto-seeded ${seeded.length} curriculum products into your MongoDB Atlas database!`);
    } else {
      console.log(`📦 Database contains ${count} products in your Atlas cluster.`);
    }

    // Insert a test contact inquiry
    const testContact = new Contact({
      name: 'Cloud Verification Educator',
      email: 'verified@gesundheit-photo.com',
      school: 'Atlas Cloud High School',
      topic: 'Live DB Verification',
      message: 'MongoDB Atlas live database connection verified.'
    });
    await testContact.save();
    console.log('✅ MongoDB Atlas Contact Logging: SUCCESSFUL! (Logged test inquiry)\n');
    await mongoose.disconnect();
  } catch (err) {
    console.error('❌ MongoDB Atlas Connection Error:', err.message, '\n');
  }

  // 2. Test Live Gemini API Key
  console.log('Testing Google Gemini AI Key...');
  if (!geminiKey) {
    console.error('❌ No GEMINI_API_KEY found in server/.env');
  } else {
    try {
      const ai = new GoogleGenAI({ apiKey: geminiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: 'Say a quick, enthusiastic 1-sentence hello to a high school photo teacher from Otto AI Assistant.',
      });
      console.log('✅ Google Gemini AI Response: SUCCESSFUL!');
      console.log(`   Reply: "${response.text?.trim()}"\n`);
    } catch (err) {
      console.error('❌ Google Gemini API Error:', err.message, '\n');
    }
  }

  console.log('==================================================');
  console.log('🎉 CLOUD CREDENTIALS VERIFICATION COMPLETE');
  console.log('==================================================\n');
}

verifyCloudCredentials();
