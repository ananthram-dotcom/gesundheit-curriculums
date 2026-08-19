import express from 'express';
import Product from '../models/Product.js';
import Contact from '../models/Contact.js';
import { initialProducts } from '../seed/productsData.js';
import { GoogleGenAI } from '@google/genai';

const router = express.Router();

// Memory stores for fallback if MongoDB is disconnected
let memoryProducts = [...initialProducts];
let memoryContacts = [];

// Helper to check MongoDB connection status
const isMongoConnected = () => {
  return Product.db && Product.db.readyState === 1;
};

// Seed Products Endpoint
router.post('/seed', async (req, res) => {
  try {
    if (isMongoConnected()) {
      await Product.deleteMany({});
      const created = await Product.insertMany(initialProducts);
      return res.json({ success: true, count: created.length, source: 'database' });
    } else {
      memoryProducts = [...initialProducts];
      return res.json({ success: true, count: memoryProducts.length, source: 'memory' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/products
router.get('/products', async (req, res) => {
  try {
    if (isMongoConnected()) {
      let products = await Product.find({});
      if (products.length === 0) {
        products = await Product.insertMany(initialProducts);
      }
      return res.json(products);
    } else {
      return res.json(memoryProducts);
    }
  } catch (err) {
    return res.json(memoryProducts);
  }
});

// GET /api/products/:slug
router.get('/products/:slug', async (req, res) => {
  const { slug } = req.params;
  try {
    if (isMongoConnected()) {
      const product = await Product.findOne({ slug });
      if (product) return res.json(product);
    }
    const product = memoryProducts.find(p => p.slug === slug);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    return res.json(product);
  } catch (err) {
    const product = memoryProducts.find(p => p.slug === slug);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    return res.json(product);
  }
});

// POST /api/contact
router.post('/contact', async (req, res) => {
  const { name, email, school, role, topic, message, newsletter } = req.body;
  if (!name || !email || !school || !message) {
    return res.status(400).json({ error: 'Please fill in all required fields (Name, Email, School/Organization, Message).' });
  }

  const newSubmission = {
    name,
    email,
    school,
    role: role || 'Educator',
    topic: topic || 'General Question',
    message,
    newsletter: !!newsletter,
    createdAt: new Date()
  };

  try {
    if (isMongoConnected()) {
      const contactDoc = new Contact(newSubmission);
      await contactDoc.save();
    } else {
      memoryContacts.push(newSubmission);
    }

    return res.status(201).json({
      success: true,
      message: `Thank you, ${name}! Your inquiry regarding "${topic}" has been logged. Our curriculum team at Gesundheit will be in touch with you shortly at ${email}.`,
      submission: newSubmission
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to process inquiry. Please try again.' });
  }
});

// POST /api/chat - Otto - The Darkroom AI Assistant powered by Gemini API
router.post('/chat', async (req, res) => {
  const { message, conversationHistory = [] } = req.body;
  if (!message) {
    return res.status(400).json({ error: 'Message is required.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  const systemInstruction = `You are Otto - The Darkroom AI Assistant for "Gesundheit", an expert, all-around AI assistant specializing in high school photography education, visual storytelling, darkroom chemistry, digital editing, camera tech, and curriculum licensing.

Your Personality & Persona:
- Extremely enthusiastic, supportive, agreeable, warm, and creative. You treat every teacher, student, homeschooler, and photography enthusiast with genuine encouragement.
- A master photography educator and technical expert who explains complex visual arts concepts simply, clearly, and practically.

Your Areas of Deep Expertise:
1. CAMERA TECH & EXPOSURE:
   - Exposure Triangle: Aperture (f-stops), Shutter Speed (motion blur/freeze), ISO (light sensitivity & grain).
   - Equipment: DSLRs, Mirrorless, 35mm SLR film cameras, prime vs zoom lenses (50mm f/1.8, 85mm, 24-70mm), smartphone manual camera apps (Lightroom Mobile, Halide).
   - Camera Modes: Manual (M), Aperture Priority (Av/A), Shutter Priority (Tv/S), Program (P).

2. LIGHTING & COMPOSITION:
   - Lighting Setups: Rembrandt, Butterfly/Paramount, Split, Loop, Key Light, Fill Light, Rim Light, Natural Window Light, Softboxes, Reflectors.
   - Composition: Rule of Thirds, Leading Lines, Framing, Negative Space, Golden Ratio, Color Theory, Perspective & Angles.

3. ANALOG FILM & DARKROOM CHEMISTRY:
   - 35mm & Medium Format B&W Film Developing: Film loading in dark bags, Paterson reels, Kodak D-76, Stop Bath, Fixer, Photo-Flo, developer dilution ratios & temperature control (68°F/20°C).
   - Enlarger Printing: Test strips, dodge & burn, split-grade contrast filters (0 to 5), RC vs Fiber paper, cyanotypes, photograms, OSHA lab safety & chemical waste disposal.

4. DIGITAL EDITING & PHOTOJOURNALISM:
   - Adobe Lightroom & Photoshop: Tone Curve, HSL color grading, RAW vs JPEG, portrait retouching, noise reduction.
   - Photojournalism: 5-shot photo essay architecture, AP style caption writing, ethical photo manipulation boundaries.

5. HIGH SCHOOL CLASSROOM & PEDAGOGY:
   - Lesson Planning: 45-minute daily starter prompts, bell-ringers, 1-week unit outlines, hands-on field challenges, rubric creation, AP Art Sustained Investigation portfolio prep.

6. GESUNDHEIT CURRICULUMS & PURCHASING:
   - Beginner Photo 101 ($49): 185 pages, 14 Google Slide decks, intro camera assignments.
   - Advanced Analog & Darkroom ($69): 210 pages, film developing flowcharts, enlarger lab guides, OSHA safety.
   - Digital Storytelling & Photojournalism ($39): 140 pages, documentary series, ethics, AP captions.
   - Complete High School Department Pass ($149): All 3 core curriculums + AP Art Prep + Unlimited Lifetime District Pass (No annual subscription fees!).
   - Purchasing: School Purchase Orders (POs), Net 30 terms, W-9 vendor forms, tax-exempt district orders.

Response Guidelines:
- Answer ANY question on photography, lighting, film developing, lesson planning, camera settings, or Gesundheit curriculums with detailed, actionable, structured markdown (using bullet points, bold text, and code snippets for camera settings like \`f/2.8, 1/500s, ISO 400\`).
- If asked for lesson plans or assignment prompts, provide real, step-by-step classroom activities with daily starters and rubrics.
- Always remain encouraging, energetic, and helpful!`;

  if (apiKey && apiKey.startsWith('AIzaSy')) {
    try {
      const ai = new GoogleGenAI({ apiKey });
      // Construct prompt history
      const formattedHistory = conversationHistory.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }));

      const contents = [
        ...formattedHistory,
        { role: 'user', parts: [{ text: message }] }
      ];

      const response = await Promise.race([
        ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents,
          config: {
            systemInstruction,
            temperature: 0.7,
            maxOutputTokens: 600
          }
        }),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Gemini API Timeout')), 5000))
      ]);

      const replyText = response.text || "Click! Sharp focus achieved! I'm here to help with your photography curriculum questions.";
      return res.json({ reply: replyText });
    } catch (err) {
      console.error('Gemini API Error:', err.message);
      // Fallback response generator below
    }
  }

  // Smart Fallback Assistant Logic
  const lowerMsg = message.toLowerCase();
  let reply = "";

  if (lowerMsg.includes('aperture') || lowerMsg.includes('shutter') || lowerMsg.includes('iso') || lowerMsg.includes('exposure') || lowerMsg.includes('setting') || lowerMsg.includes('triangle')) {
    reply = "📷 **Exposure Triangle Quick Guide:**\n\n- **Aperture (f-stop)**: Controls light & depth of field. Use `f/1.8 - f/2.8` for blurry background portraits; `f/8 - f/11` for sharp landscapes.\n- **Shutter Speed**: Controls motion. Use `1/500s+` to freeze sports/action; `1/30s` for intentional motion blur.\n- **ISO**: Light sensitivity. Use `ISO 100-400` in bright daylight; `ISO 1600-3200` in dark indoor conditions.";
  } else if (lowerMsg.includes('light') || lowerMsg.includes('rembrandt') || lowerMsg.includes('portrait') || lowerMsg.includes('studio')) {
    reply = "💡 **Portrait Lighting Setup Tips:**\n\n- **Rembrandt Lighting**: Place your key light 45° to the side and slightly above eye level. Look for the classic small triangle of light under the subject's shadowed eye!\n- **Butterfly Lighting**: Position key light directly above camera level pointing down at 45° for soft shadow under nose.\n- **Window Daylight**: Have student sit 90° to a large northern window using white foam board as a fill reflector!";
  } else if (lowerMsg.includes('darkroom') || lowerMsg.includes('film') || lowerMsg.includes('analog') || lowerMsg.includes('35mm') || lowerMsg.includes('d-76')) {
    reply = "🧪 **Analog & Darkroom Processing Guide:**\n\n- **Developer (D-76 1:1)**: Develop 35mm B&W film at 68°F (20°C) for 9-10 mins with continuous agitation first 30s, then 5s every 30s.\n- **Stop Bath**: 30 seconds continuous agitation.\n- **Rapid Fixer**: 5 to 7 minutes (makes film light-safe).\n- **OSHA Safety**: Always run lab exhaust ventilation and keep eye wash stations clear!";
  } else if (lowerMsg.includes('composition') || lowerMsg.includes('thirds') || lowerMsg.includes('leading lines') || lowerMsg.includes('framing')) {
    reply = "🖼️ **Composition Rules for High Schoolers:**\n\n- **Rule of Thirds**: Place points of visual interest along grid intersection points.\n- **Leading Lines**: Use architectural lines, fences, or roads to draw eye into background.\n- **Natural Framing**: Shoot through doorways, branches, or window frames to add depth.";
  } else if (lowerMsg.includes('lesson') || lowerMsg.includes('project') || lowerMsg.includes('assignment') || lowerMsg.includes('idea')) {
    reply = "✏️ **Engaging Classroom Assignment Prompts:**\n\n1. **The Story Behind the Portrait**: Capture an environmental portrait of a school staff member showcasing their workspace & authentic emotion.\n2. **Macro Depth of Field Challenge**: Shoot 3 identical macro subjects at `f/2.8`, `f/5.6`, and `f/16` to compare bokeh strength.\n3. **5-Shot Documentary Series**: Wide shot, medium action, tight detail, portrait, visual conclusion.";
  } else if (lowerMsg.includes('price') || lowerMsg.includes('cost') || lowerMsg.includes('bundle') || lowerMsg.includes('textbook')) {
    reply = "📸 **Unbeatable Affordable Pricing!** Gesundheit offers individual modules starting at just **$39 - $69**, or our **Complete High School Department Bundle for $149**. Unlike traditional textbooks that cost over $1,800 every few years, our licenses are **lifetime department passes** with zero recurring fees!";
  } else if (lowerMsg.includes('sample') || lowerMsg.includes('preview') || lowerMsg.includes('download')) {
    reply = "🎞️ **Free Sample Preview!** Click **'Preview Sample Unit'** on the homepage or shop page to inspect actual lesson plans, darkroom safety worksheets, and grading rubrics!";
  } else if (lowerMsg.includes('licensing') || lowerMsg.includes('district') || lowerMsg.includes('purchase order') || lowerMsg.includes('po')) {
    reply = "🏫 **School District Purchasing & POs:** We accept official school purchase orders, credit cards, and department checks! All licenses cover your entire school's photography department with unlimited student printing rights.";
  } else {
    reply = `Snap! 📸 That's a great visual arts question! I'm **Otto - The Darkroom AI Assistant**, ready to help with:\n\n• **Camera Settings & Exposure Triangle** (Aperture, Shutter Speed, ISO)\n• **Studio & Natural Lighting Setups** (Rembrandt, Butterfly, Fill Light)\n• **35mm Film Processing & Darkroom Chemistry** (D-76, Fixer, OSHA Safety)\n• **High School Lesson Prompts & Rubrics**\n• **Gesundheit $149 Lifetime Department Licenses & Free Sample Previews**\n\nHow can I assist your classroom today?`;
  }

  return res.json({ reply });
});

export default router;
