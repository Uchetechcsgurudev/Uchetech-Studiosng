import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, "uchetech.db");

function initDatabase() {
  const schema = `
    CREATE TABLE IF NOT EXISTS visits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      path TEXT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      ip TEXT
    );
    
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      phone TEXT,
      service TEXT,
      details TEXT,
      status TEXT DEFAULT 'New',
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      role TEXT,
      company TEXT,
      content TEXT,
      avatarUrl TEXT,
      rating INTEGER,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `;

  try {
    const instance = new Database(dbPath);
    instance.exec(schema);
    return instance;
  } catch (err: any) {
    console.error("Database error during init, recovering:", err);
    if (fs.existsSync(dbPath)) {
      try {
        fs.unlinkSync(dbPath);
      } catch (unlinkErr) {
        console.error("Failed to delete corrupted database file:", unlinkErr);
      }
    }
    const instance = new Database(dbPath);
    instance.exec(schema);
    return instance;
  }
}

const db = initDatabase();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/track", (req, res) => {
    const { path } = req.body;
    const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
    
    const stmt = db.prepare("INSERT INTO visits (path, ip) VALUES (?, ?)");
    stmt.run(path, String(ip));
    
    res.json({ success: true });
  });

  app.post("/api/consult", async (req, res) => {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: "Prompt is required" });

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY is missing from environment variables.");
      return res.status(500).json({ error: "API configuration error. Please ensure GEMINI_API_KEY is set in the Secrets panel." });
    }

    try {
      // Create a fresh instance to ensure we use the latest environment variables
      const aiClient = new GoogleGenAI({ apiKey });
      
      const response = await aiClient.models.generateContent({
        model: "gemini-2.0-flash", // Using a stable model for better reliability
        contents: [{
          role: "user",
          parts: [{ text: `You are an expert Digital Strategy Consultant for Uchetech Studiosng. 
          A potential client is asking for advice. 
          
          Context about Uchetech Studiosng:
          - We build high-performance digital assets (Websites, Apps).
          - We focus on SMEs in Africa (Wedding Planners, Fashion, Education).
          - We use modern tech: React, Node.js, AI integration.
          - We focus on ROI and growth, not just "pretty" designs.
          
          Client Request: ${prompt}
          
          Provide a professional, technical, and strategic response. 
          Suggest a tech stack and a growth strategy. 
          Keep it concise but impressive.` }]
        }],
        config: {
          temperature: 0.7,
          topP: 0.95,
          topK: 40,
        }
      });

      if (!response.text) {
        throw new Error("Empty response from Gemini API");
      }

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      const errorMessage = error?.message || "Unknown error";
      res.status(500).json({ 
        error: "I'm having trouble connecting to my strategic brain.",
        details: process.env.NODE_ENV === 'development' ? errorMessage : undefined
      });
    }
  });

  app.get("/api/stats", (req, res) => {
    try {
      const totalVisits = db.prepare("SELECT COUNT(*) as count FROM visits").get() as { count: number } | undefined;
      const recentVisits = db.prepare("SELECT * FROM visits ORDER BY timestamp DESC LIMIT 10").all();
      const leadsCount = db.prepare("SELECT COUNT(*) as count FROM leads").get() as { count: number } | undefined;
      
      const total = totalVisits?.count ?? 0;
      const leads = leadsCount?.count ?? 0;

      res.json({
        totalVisits: total,
        recentVisits: recentVisits || [],
        leadsCount: leads,
        activeUsers: Math.floor(Math.random() * 50) + 10,
        conversionRate: ((leads / (total || 1)) * 100).toFixed(1),
        avgSessionTime: "4m 12s"
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/leads", (req, res) => {
    const { name, email, phone, service, details } = req.body;
    const stmt = db.prepare("INSERT INTO leads (name, email, phone, service, details) VALUES (?, ?, ?, ?, ?)");
    stmt.run(name, email, phone, service, details);
    res.json({ success: true });
  });

  app.get("/api/leads", (req, res) => {
    const leads = db.prepare("SELECT * FROM leads ORDER BY timestamp DESC").all();
    res.json(leads);
  });

  // Direct PDF Download Endpoint
  app.get("/api/download-audit-pdf", (req, res) => {
    const pdfPath = path.join(__dirname, "public", "Uchetech_Studios_SEO_Audit.pdf");
    if (fs.existsSync(pdfPath)) {
      res.setHeader("Content-Disposition", 'attachment; filename="Uchetech_Studios_SEO_Audit_Report.pdf"');
      res.setHeader("Content-Type", "application/pdf");
      const fileStream = fs.createReadStream(pdfPath);
      fileStream.pipe(res);
    } else {
      res.status(404).send("Audit report PDF not found");
    }
  });

  // Testimonials API
  app.get("/api/testimonials", (req, res) => {
    const testimonials = db.prepare("SELECT * FROM testimonials ORDER BY timestamp DESC").all();
    res.json(testimonials);
  });

  app.post("/api/testimonials", (req, res) => {
    const { name, role, company, content, avatarUrl, rating } = req.body;
    const stmt = db.prepare("INSERT INTO testimonials (name, role, company, content, avatarUrl, rating) VALUES (?, ?, ?, ?, ?, ?)");
    const result = stmt.run(name, role, company, content, avatarUrl, rating);
    res.json({ id: result.lastInsertRowid, success: true });
  });

  app.put("/api/testimonials/:id", (req, res) => {
    const { id } = req.params;
    const { name, role, company, content, avatarUrl, rating } = req.body;
    const stmt = db.prepare("UPDATE testimonials SET name = ?, role = ?, company = ?, content = ?, avatarUrl = ?, rating = ? WHERE id = ?");
    stmt.run(name, role, company, content, avatarUrl, rating, id);
    res.json({ success: true });
  });

  app.delete("/api/testimonials/:id", (req, res) => {
    const { id } = req.params;
    const stmt = db.prepare("DELETE FROM testimonials WHERE id = ?");
    stmt.run(id);
    res.json({ success: true });
  });

  app.get("/api/analytics", (req, res) => {
    // Get last 7 days of traffic
    const traffic = db.prepare(`
      SELECT date(timestamp) as date, COUNT(*) as visits 
      FROM visits 
      WHERE timestamp >= date('now', '-7 days')
      GROUP BY date(timestamp)
      ORDER BY date
    `).all();

    // Get last 7 days of leads
    const leads = db.prepare(`
      SELECT date(timestamp) as date, COUNT(*) as count 
      FROM leads 
      WHERE timestamp >= date('now', '-7 days')
      GROUP BY date(timestamp)
      ORDER BY date
    `).all();

    res.json({ traffic, leads });
  });

  // Explicitly serve public assets (favicons, manifest, logos)
  app.use(express.static(path.join(process.cwd(), "public")));

  // Vite middleware for development
  const isProd = process.env.NODE_ENV === "production";
  
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT} in ${isProd ? 'production' : 'development'} mode`);
  });
}

startServer();
