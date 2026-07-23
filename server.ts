import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization helper for Gemini
function getGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    platform: 'YatraAI - Smart Public Transport India',
    timestamp: new Date().toISOString(),
    geminiAvailable: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY',
  });
});

// AI Multilingual Transport Assistant Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, language = 'English', city = 'Delhi NCR' } = req.body;

    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message text is required' });
      return;
    }

    const ai = getGenAIClient();
    if (!ai) {
      // Graceful fallback response if Gemini key isn't provided
      res.json({
        reply: `[YatraAI Assistant in ${language}]: Bus DL-01-PC-5341 (Route DTC-534A to Nehru Place) is arriving in 4 minutes. The bus is 45% occupied with 16 seats available. Traffic along Ring Road Expressway is smooth.`,
        source: 'Simulated Engine',
      });
      return;
    }

    const systemInstruction = `You are YatraAI, an enterprise-grade AI Public Transport Assistant for India.
You assist passengers, smart city transport authorities, and bus drivers across Indian metropolitan transport corporations (DTC Delhi, BEST Mumbai, BMTC Bengaluru, MTC Chennai, TSRTC Hyderabad, MSRTC Maharashtra, Metro Rail).
Respond in the language requested by the user: ${language} (or detect if user wrote in Hindi, Marathi, Tamil, Bengali, Telugu, Kannada, or English).

Provide precise, helpful information on:
- Live bus tracking & ETA predictions
- Route recommendations and Metro/Bus transfers
- Delay explanations (traffic congestion, rain, festival crowds like Diwali/Ganesh Chaturthi)
- Ticket fares and pass booking guidance
- Complaint lodging assistance

Keep responses structured, concise, friendly, and visually appealing using bullet points and emojis.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `[User Location Context: ${city}] Passenger Query: "${message}"`,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || 'Sorry, I could not process your transport query right now.';
    res.json({ reply, source: 'Gemini 3.6 Flash AI' });
  } catch (error: any) {
    console.error('Error in /api/chat:', error);
    res.status(500).json({
      error: 'AI Chatbot processing failed',
      details: error?.message || 'Unknown error',
    });
  }
});

// AI Delay & Traffic Prediction Endpoint
app.post('/api/ai/predict-delay', async (req, res) => {
  try {
    const { busNumber, routeCode, weather, trafficLevel, festivalEvent, timeOfDay } = req.body;

    const ai = getGenAIClient();
    if (!ai) {
      // Fallback prediction algorithm
      let estimatedDelayMin = 0;
      if (weather === 'Heavy Rain') estimatedDelayMin += 8;
      if (trafficLevel === 'Heavy') estimatedDelayMin += 12;
      if (festivalEvent && festivalEvent !== 'None') estimatedDelayMin += 10;
      if (timeOfDay === 'Peak Morning (8 AM - 11 AM)') estimatedDelayMin += 6;

      res.json({
        busNumber: busNumber || 'DL-01-PC-5341',
        routeCode: routeCode || 'DTC-534A',
        predictedDelayMin: estimatedDelayMin,
        delaySeverity: estimatedDelayMin > 10 ? 'High' : estimatedDelayMin > 4 ? 'Moderate' : 'Low',
        riskFactors: [
          weather !== 'Clear' ? `Adverse Weather: ${weather}` : null,
          trafficLevel !== 'Normal' ? `Road Traffic: ${trafficLevel}` : null,
          festivalEvent !== 'None' ? `Crowd Event: ${festivalEvent}` : null,
        ].filter(Boolean),
        aiAdvice: estimatedDelayMin > 8 ? 'Consider taking Metro Line 2 as a faster alternative route.' : 'Bus is operating within acceptable variance.',
        confidencePercent: 94,
      });
      return;
    }

    const prompt = `Analyze and predict public transport delay for Bus ${busNumber} on route ${routeCode} in India.
Condition parameters:
- Weather: ${weather || 'Clear'}
- Road Traffic: ${trafficLevel || 'Normal'}
- Festival/Event: ${festivalEvent || 'None'}
- Time of Day: ${timeOfDay || 'Peak Evening'}

Provide a JSON output with fields:
- predictedDelayMin (number)
- delaySeverity ("Low" | "Moderate" | "High")
- riskFactors (array of strings)
- aiAdvice (string short recommendation)
- confidencePercent (number between 85 and 99)`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsedData = JSON.parse(response.text || '{}');
    res.json(parsedData);
  } catch (error: any) {
    console.error('Error in /api/ai/predict-delay:', error);
    res.status(500).json({ error: 'AI prediction failed', details: error?.message });
  }
});

// AI Route Optimization Engine
app.post('/api/ai/optimize-route', async (req, res) => {
  try {
    const { origin, destination, city = 'Delhi NCR', preference = 'FASTEST', allowMetro = true, allowBus = true, allowAuto = true } = req.body;

    const ai = getGenAIClient();
    if (!ai) {
      res.json({
        recommendedRoute: {
          title: `Multi-Modal Metro + EV Bus via ${origin} Skywalk Hub`,
          tag: preference || 'MULTI_MODAL',
          durationMin: 27,
          transfers: 1,
          fareRs: 35,
          crowdLevel: 'Low',
          co2SavedKg: 3.6,
          isMultiModal: true,
          modesUsed: ['Metro', 'Walk', 'Bus'],
          interchangeHub: `${origin} Multi-Modal Transit Interchange (Gate 2)`,
          steps: [
            `Board Metro Line at ${origin} Station towards Multi-Modal Hub (12 min, 4 stops)`,
            `Change via covered footbridge to Bus Terminal Bay 3 (3 min walk)`,
            `Board AC Electric Bus directly to ${destination} (12 min)`
          ],
          legs: [
            {
              id: 'l1',
              mode: 'Metro',
              title: `${city} Metro Express Line`,
              fromStop: `${origin} Station`,
              toStop: `${origin} Interchange`,
              durationMin: 12,
              fareRs: 25,
              routeNumberOrLine: 'Line 2 Rapid Transit',
              frequencyOrEta: 'Trains every 3 mins',
              instructions: 'Board front coaches for easy interchange access.'
            },
            {
              id: 'l2',
              mode: 'Walk',
              title: 'Pedestrian Skywalk Interchange',
              fromStop: 'Metro Exit Gate 2',
              toStop: 'Bus Platform 3',
              durationMin: 3,
              fareRs: 0,
              instructions: 'Escalator and elevator accessible pathway.'
            },
            {
              id: 'l3',
              mode: 'Bus',
              title: 'Feeder AC Electric Bus',
              fromStop: 'Interchange Platform 3',
              toStop: `${destination} Terminal`,
              durationMin: 12,
              fareRs: 10,
              routeNumberOrLine: 'EV Feeder Shuttle',
              frequencyOrEta: 'Bus arriving in 2 mins',
              instructions: 'Direct non-stop feeder connection.'
            }
          ]
        },
      });
      return;
    }

    const prompt = `Suggest the best multi-modal smart public transit route from "${origin}" to "${destination}" in ${city}, India.
User preference: ${preference} (Options: FASTEST, CHEAPEST, LEAST_CROWDED, ECO_FRIENDLY, MULTI_MODAL).
Mode permissions: Allow Metro: ${allowMetro}, Allow Bus: ${allowBus}, Allow Auto/E-rickshaw: ${allowAuto}.
Combine Bus, Metro, Walking skywalks, and E-Rickshaws for the most efficient travel path.

Return a JSON object with:
- title (string, e.g. "Metro Line 3 + Electric Bus Feeder")
- tag ("FASTEST" | "CHEAPEST" | "LEAST_CROWDED" | "ECO_FRIENDLY" | "MULTI_MODAL")
- durationMin (number)
- transfers (number)
- fareRs (number)
- crowdLevel ("Low" | "Medium" | "High")
- co2SavedKg (number)
- isMultiModal (boolean)
- modesUsed (array e.g. ["Metro", "Walk", "Bus"])
- interchangeHub (string, e.g. "Lajpat Nagar Multi-Modal Transit Hub")
- steps (array of strings for step-by-step guidance)
- legs (array of objects with: id, mode ("Bus"|"Metro"|"Walk"|"Auto"|"BRTS"), title, fromStop, toStop, durationMin, fareRs, routeNumberOrLine, frequencyOrEta, instructions)`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const routeData = JSON.parse(response.text || '{}');
    res.json({ recommendedRoute: routeData });
  } catch (error: any) {
    console.error('Error in /api/ai/optimize-route:', error);
    res.status(500).json({ error: 'Route optimization failed', details: error?.message });
  }
});

// Start Express + Vite Server
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[YatraAI Server] Running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
