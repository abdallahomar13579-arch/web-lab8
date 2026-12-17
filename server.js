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

