import express from "express";
import {
  startScan,
  getUserReports,
  getReportById,
  deleteReport,
  receiveN8nResult,
} from "../controllers/scanController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

// POST /api/scan - Start a new scan (requires auth)
router.post("/scan", authMiddleware, startScan);

// GET /api/reports - Get all reports for the logged-in user (requires auth)
router.get("/reports", authMiddleware, getUserReports);

// GET /api/reports/:id - Get a specific report with full HTML (requires auth)
router.get("/reports/:id", authMiddleware, getReportById);

// DELETE /api/reports/:id - Delete a specific report (requires auth)
router.delete("/reports/:id", authMiddleware, deleteReport);

// POST /api/webhook/n8n-result - Receive result from n8n (public, called by n8n)
router.post("/webhook/n8n-result", receiveN8nResult);

export default router;
