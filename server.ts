import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";
import cookieParser from "cookie-parser";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("database.sqlite");

// Admin credentials from environment variables
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const SESSION_SECRET = process.env.SESSION_SECRET || "default_secret_change_me";

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS properties (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    price TEXT NOT NULL,
    loc TEXT NOT NULL,
    type TEXT NOT NULL,
    img TEXT NOT NULL,
    description TEXT,
    features TEXT,
    bedrooms INTEGER,
    bathrooms INTEGER,
    sqft INTEGER,
    rera_number TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Migration: Add columns if they don't exist
  PRAGMA foreign_keys=OFF;
  BEGIN TRANSACTION;
  CREATE TABLE IF NOT EXISTS properties_new (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    price TEXT NOT NULL,
    loc TEXT NOT NULL,
    type TEXT NOT NULL,
    img TEXT NOT NULL,
    description TEXT,
    features TEXT,
    bedrooms INTEGER,
    bathrooms INTEGER,
    sqft INTEGER,
    rera_number TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  INSERT INTO properties_new (id, title, price, loc, type, img, description, features, bedrooms, bathrooms, sqft, created_at)
  SELECT id, title, price, loc, type, img, description, features, bedrooms, bathrooms, sqft, created_at FROM properties;
  DROP TABLE properties;
  ALTER TABLE properties_new RENAME TO properties;
  COMMIT;
  PRAGMA foreign_keys=ON;

  CREATE TABLE IF NOT EXISTS blogs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    date TEXT NOT NULL,
    img TEXT NOT NULL,
    category TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.set("trust proxy", 1);
  app.use(express.json());
  app.use(cookieParser(SESSION_SECRET));

  // Auth Middleware
  const isAuthenticated = (req: any, res: any, next: any) => {
    if (req.signedCookies.admin_session === "true") {
      next();
    } else {
      res.status(401).json({ error: "Unauthorized" });
    }
  };

  // Auth Routes
  app.post("/api/login", (req, res) => {
    const { email, password } = req.body;
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      console.error("ADMIN_EMAIL or ADMIN_PASSWORD not set in environment variables");
      return res.status(500).json({ 
        error: "Admin credentials not configured. Please set ADMIN_EMAIL and ADMIN_PASSWORD in environment variables." 
      });
    }
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      res.cookie("admin_session", "true", {
        httpOnly: true,
        signed: true,
        secure: true,
        sameSite: "none",
        maxAge: 24 * 60 * 60 * 1000 // 1 day
      });
      res.json({ success: true });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });

  app.post("/api/logout", (req, res) => {
    res.clearCookie("admin_session");
    res.json({ success: true });
  });

  app.get("/api/auth/check", (req, res) => {
    if (req.signedCookies.admin_session === "true") {
      res.json({ authenticated: true });
    } else {
      res.json({ authenticated: false });
    }
  });

  // API Routes
  app.get("/api/properties", (req, res) => {
    const properties = db.prepare("SELECT * FROM properties ORDER BY created_at DESC").all();
    res.json(properties);
  });

  app.get("/api/properties/:id", (req, res) => {
    const property = db.prepare("SELECT * FROM properties WHERE id = ?").get(req.params.id);
    if (property) {
      res.json(property);
    } else {
      res.status(404).json({ error: "Property not found" });
    }
  });

  app.post("/api/properties", isAuthenticated, (req, res) => {
    const { title, price, loc, type, img, description, features, bedrooms, bathrooms, sqft, rera_number } = req.body;
    const info = db.prepare(
      "INSERT INTO properties (title, price, loc, type, img, description, features, bedrooms, bathrooms, sqft, rera_number) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).run(title, price, loc, type, img, description, features, bedrooms, bathrooms, sqft, rera_number);
    res.json({ id: info.lastInsertRowid });
  });

  app.get("/api/blogs", (req, res) => {
    const blogs = db.prepare("SELECT * FROM blogs ORDER BY created_at DESC").all();
    res.json(blogs);
  });

  app.get("/api/blogs/:id", (req, res) => {
    const blog = db.prepare("SELECT * FROM blogs WHERE id = ?").get(req.params.id);
    if (blog) {
      res.json(blog);
    } else {
      res.status(404).json({ error: "Blog post not found" });
    }
  });

  app.post("/api/blogs", isAuthenticated, (req, res) => {
    const { title, date, img, category, content } = req.body;
    const info = db.prepare(
      "INSERT INTO blogs (title, date, img, category, content) VALUES (?, ?, ?, ?, ?)"
    ).run(title, date, img, category, content);
    res.json({ id: info.lastInsertRowid });
  });

  // Seed initial data if empty
  const propertyCount = db.prepare("SELECT COUNT(*) as count FROM properties").get() as { count: number };
  if (propertyCount.count === 0) {
    const initialProperties = [
      { img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800", title: "The Golden Penthouse", price: "$4.5M", loc: "Dubai Marina, UAE", type: "Apartments", description: "A stunning penthouse with panoramic views of the Dubai Marina. Features world-class amenities and bespoke finishes.", features: "Private Pool, Smart Home, Concierge", bedrooms: 3, bathrooms: 3, sqft: 1285, rera_number: "RERA-123456" },
      { img: "https://images.unsplash.com/photo-1600607687940-4e2003e75c29?auto=format&fit=crop&q=80&w=800", title: "Skyline Business Hub", price: "$12M", loc: "Manhattan, NY", type: "Offices", description: "Prime commercial space in the heart of Manhattan. Perfect for global headquarters.", features: "High-speed Elevators, 24/7 Security, LEED Certified", bedrooms: null, bathrooms: null, sqft: null, rera_number: "NY-COMM-789" },
      { img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=800", title: "Azure Waterfront Villa", price: "$8.2M", loc: "Santorini, Greece", type: "Villas", description: "Breathtaking waterfront villa in Santorini. Experience the ultimate Mediterranean lifestyle.", features: "Infinity Pool, Wine Cellar, Direct Beach Access", bedrooms: 4, bathrooms: 5, sqft: 3500, rera_number: "GR-VILLA-001" },
      { img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800", title: "Emerald Retail Plaza", price: "$6.8M", loc: "London, UK", type: "Retails", description: "High-traffic retail plaza in a prestigious London neighborhood.", features: "Underground Parking, Modern Architecture, High Footfall", bedrooms: null, bathrooms: null, sqft: null, rera_number: "UK-RETAIL-555" },
    ];
    const insertProp = db.prepare("INSERT INTO properties (title, price, loc, type, img, description, features, bedrooms, bathrooms, sqft, rera_number) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    initialProperties.forEach(p => insertProp.run(p.title, p.price, p.loc, p.type, p.img, p.description, p.features, p.bedrooms, p.bathrooms, p.sqft, p.rera_number));
  }

  const blogCount = db.prepare("SELECT COUNT(*) as count FROM blogs").get() as { count: number };
  if (blogCount.count === 0) {
    const initialBlogs = [
      { title: "The Future of Real Estate in 2026", date: "Oct 12, 2025", img: "https://images.unsplash.com/photo-1449156001935-d2863fb72610?auto=format&fit=crop&q=80&w=800", category: "Market Trends", content: "The real estate landscape is shifting rapidly. In 2026, we expect to see a massive surge in smart-city integration and sustainable living spaces..." },
      { title: "Why Luxury Property is a Safe Haven", date: "Nov 05, 2025", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800", category: "Investment", content: "In times of economic uncertainty, luxury real estate remains one of the most stable asset classes. Here is why high-net-worth individuals are doubling down..." },
      { title: "Maximizing ROI in Commercial Spaces", date: "Dec 15, 2025", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800", category: "Commercial", content: "Commercial real estate requires a different strategy. From tenant mix to adaptive reuse, we explore the key drivers of ROI in today's market..." },
    ];
    const insertBlog = db.prepare("INSERT INTO blogs (title, date, img, category, content) VALUES (?, ?, ?, ?, ?)");
    initialBlogs.forEach(b => insertBlog.run(b.title, b.date, b.img, b.category, b.content));
  }

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
