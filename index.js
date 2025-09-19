const express = require("express");
const admin = require("firebase-admin");
const cors = require("cors");
const path = require("path");

// Load Firebase service account JSON
const serviceAccount = require("./13c01b6e-9803-4219-8c0a-83d3ab878c36.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://talenthunt-3ce2e.firebaseio.com"
});

const app = express();
app.use(cors());
app.use(express.json());

// Example protected API route
app.get("/api/hello", async (req, res) => {
  res.json({ message: "Hello from Firebase Admin + Express!" });
});

// Example: Verify Firebase ID Token
app.post("/api/verifyToken", async (req, res) => {
  try {
    const { token } = req.body;
    const decoded = await admin.auth().verifyIdToken(token);
    res.json({ success: true, uid: decoded.uid, email: decoded.email });
  } catch (err) {
    res.status(401).json({ success: false, error: err.message });
  }
});

// Serve frontend (if needed)
app.use(express.static(path.join(__dirname, "frontend")));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
