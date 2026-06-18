import express from "express";
import http from "http";
import { Server as SocketIOServer } from "socket.io";
import dotenv from "dotenv";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import scanRoutes from "./routes/scanRoutes.js";

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();
const server = http.createServer(app);

// Initialize Socket.io
const io = new SocketIOServer(server, {
  cors: {
    origin: "*", // Allow all origins (adjust in production)
    methods: ["GET", "POST"],
  },
});

// Make io accessible in controllers via req.app.get("io")
app.set("io", io);

// ── Middleware ──────────────────────────────────────────
app.use(cors());
app.use(express.json({ limit: "10mb" })); // Large limit for HTML reports

// ── Swagger Docs ───────────────────────────────────────
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Buggy API Docs',
}));

// ── Routes ─────────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api", scanRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "🐛 Buggy Backend API is running",
    docs: "http://localhost:5000/api-docs",
  });
});

// ── Socket.io Connection ───────────────────────────────
io.on("connection", (socket) => {
  console.log(`🔌 Socket connected: ${socket.id}`);

  // When a user authenticates, they join a room with their userId
  // so we can send them targeted notifications
  socket.on("join", (userId) => {
    socket.join(userId);
    console.log(`👤 User ${userId} joined their room`);
  });

  socket.on("disconnect", () => {
    console.log(`❌ Socket disconnected: ${socket.id}`);
  });
});

// ── Start Server ───────────────────────────────────────
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Socket.io ready`);
  console.log(`📖 Swagger docs: http://localhost:${PORT}/api-docs`);
});

// Export for Vercel serverless
export default app;
