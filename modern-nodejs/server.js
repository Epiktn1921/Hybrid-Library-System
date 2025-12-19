import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import path from "path"
import { fileURLToPath } from "url"

// Load environment variables
dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Serve static frontend files
app.use(express.static(path.join(__dirname, "../frontend")))

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Library Management System API is running" })
})

// TODO: API routes will be added here
// app.use('/api/physical', physicalBooksRoutes);
// app.use('/api/digital', digitalResourcesRoutes);
// app.use('/api/internal', internalRoutes);

// Placeholder routes
app.get("/api/digital/resources", (req, res) => {
  res.json({ message: "Digital resources endpoint - coming soon" })
})

app.get("/api/physical/books", (req, res) => {
  res.json({ message: "Physical books endpoint - coming soon" })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" })
})

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: "Something went wrong!" })
})

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`)
  console.log(`📚 Frontend: http://localhost:${PORT}`)
  console.log(`🔧 API Health: http://localhost:${PORT}/health`)
})
