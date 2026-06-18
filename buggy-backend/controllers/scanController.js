import Report from "../models/Report.js";

// @desc    Start a new scan (create pending report & trigger n8n)
// @route   POST /api/scan
// @access  Private
export const startScan = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ message: "URL is required" });
    }

    // Create a pending report in the database
    const report = await Report.create({
      userId: req.user._id,
      url,
      status: "pending",
    });

    // Trigger the n8n webhook to start the scan
    const n8nUrl = process.env.N8N_WEBHOOK_URL;

    if (n8nUrl) {
      try {
        console.log(`📤 Sending to n8n: ${n8nUrl}`);
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

        const response = await fetch(n8nUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            reportId: report._id.toString(),
            url: url,
          }),
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        const responseText = await response.text();
        if (!response.ok) {
          console.warn(`⚠️ n8n webhook returned status: ${response.status} - ${responseText}`);
        } else {
          console.log(`✅ n8n webhook triggered for report: ${report._id}`);
          console.log(`📥 n8n response: ${responseText}`);
        }
      } catch (n8nError) {
        // Don't fail the scan request if n8n is unreachable
        console.error("⚠️ Failed to trigger n8n webhook:", n8nError.name === 'AbortError' ? 'Request Timeout' : n8nError.message);
      }
    } else {
      console.warn("⚠️ N8N_WEBHOOK_URL not set in .env");
    }

    res.status(201).json({
      message: "Scan started successfully",
      report: {
        _id: report._id,
        url: report.url,
        status: report.status,
        createdAt: report.createdAt,
      },
    });
  } catch (error) {
    console.error("Start scan error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get all reports for the logged-in user
// @route   GET /api/reports
// @access  Private
export const getUserReports = async (req, res) => {
  try {
    const reports = await Report.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .select("-reportHtml"); // Don't send full HTML in list view

    res.json(reports);
  } catch (error) {
    console.error("Get reports error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get a single report by ID (with full HTML)
// @route   GET /api/reports/:id
// @access  Private
export const getReportById = async (req, res) => {
  try {
    const report = await Report.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    res.json(report);
  } catch (error) {
    console.error("Get report by ID error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Delete a report by ID
// @route   DELETE /api/reports/:id
// @access  Private
export const deleteReport = async (req, res) => {
  try {
    const report = await Report.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!report) {
      return res.status(404).json({ message: "Report not found or not authorized to delete" });
    }

    res.json({ message: "Report deleted successfully" });
  } catch (error) {
    console.error("Delete report error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Receive scan result from n8n webhook
// @route   POST /api/webhook/n8n-result
// @access  Public (called by n8n, not by a user)
export const receiveN8nResult = async (req, res) => {
  try {
    const { reportId, reportHtml, status } = req.body;

    if (!reportId) {
      return res.status(400).json({ message: "reportId is required" });
    }

    const report = await Report.findById(reportId);

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    // Update the report with the result
    report.status = status || "completed";
    report.reportHtml = reportHtml || "";
    await report.save();

    console.log(`✅ Report ${reportId} updated to ${report.status}`);

    // Emit real-time event via Socket.io to notify the user
    const io = req.app.get("io");
    if (io) {
      io.to(report.userId.toString()).emit("report-updated", {
        _id: report._id,
        url: report.url,
        status: report.status,
        updatedAt: report.updatedAt,
      });
      console.log(`📡 Socket.io event emitted to user: ${report.userId}`);
    }

    res.json({ message: "Report updated successfully" });
  } catch (error) {
    console.error("n8n webhook error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
