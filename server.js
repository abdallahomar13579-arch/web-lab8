import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, "public");

const app = express();
const PORT = process.env.PORT || 3000;

// Hard-coded programme data (immutable constants)
const PROGRAMME_INFO = {
  name: "Applied Systems & Web Foundations",
  cohort: "Autumn 2026",
  summary:
    "An introductory computing track covering HTTP fundamentals, server routing, systems tooling, and browser-server communication."
};

const COURSES = Object.freeze([
  Object.freeze({ id: "CS101", title: "Introduction to Computing", credits: 4 }),
  Object.freeze({ id: "WEB201", title: "HTTP & Web Server Fundamentals", credits: 3 }),
  Object.freeze({ id: "SYS204", title: "Operating Systems & Processes", credits: 4 })
]);

let requestsServed = 0;

// 1. Request logger middleware
function requestLogger(req, res, next) {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
}

// 2. Request counter middleware
function requestCounter(req, res, next) {
  requestsServed += 1;
  next();
}

// Register middlewares before static files and routes
app.use(requestLogger);
app.use(requestCounter);

// Serve static files from public/
app.use(express.static(publicDir));

// Routes
app.get("/hello", (req, res) => {
  res.type("text/plain").send("Hello from Abdallah's server");
});

app.get("/robots.txt", (req, res) => {
  res.type("text/plain").send("User-agent: *\nDisallow: /api/admin\n");
});

app.get("/old-page", (req, res) => {
  res.redirect("/hello");
});

app.get("/api/courses", (req, res) => {
  res.json(COURSES);
});

app.get("/api/status", (req, res) => {
  res.json({
    status: "ok",
    nodeVersion: process.version,
    uptimeSeconds: Math.floor(process.uptime())
  });
});

app.get("/api/headers", (req, res) => {
  res.json({
    "User-Agent": req.get("user-agent") ?? null,
    Accept: req.get("accept") ?? null
  });
});

app.post("/api/subscribe", (req, res) => {
  res.status(201).json({ subscribed: true });
});

app.get("/api/admin", (req, res) => {
  res.status(403).json({ error: "Forbidden" });
});

app.get("/api/stats", (req, res) => {
  res.json({
    requestsServed,
    programme: PROGRAMME_INFO.name
  });
});

// Express 5 compatible 404 fallback (placed after all valid routes)
app.use((req, res) => {
  if (req.path.startsWith("/api")) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.status(404).type("text/plain").send("404 - Page not found");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});