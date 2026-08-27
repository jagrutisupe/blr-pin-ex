import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
app.use(cors());
app.use(express.json());

const BANGALORE_PINCODE_PATTERN = /^560\d{3}$/;
const POSTAL_API_BASE = "https://api.postalpincode.in/pincode";

/**
 * GET /api/pincode/:code
 * Looks up area/post-office details for a given 6-digit Indian pincode
 * using the public India Post API, and flags whether it belongs to Bangalore.
 */
app.get("/api/pincode/:code", async (req, res) => {
  const { code } = req.params;

  if (!/^\d{6}$/.test(code)) {
    return res.status(400).json({ error: "Pincode must be exactly 6 digits." });
  }

  try {
    const { data } = await axios.get(`${POSTAL_API_BASE}/${code}`);
    const result = Array.isArray(data) ? data[0] : null;

    if (!result || result.Status !== "Success" || !result.PostOffice) {
      return res.status(404).json({ error: `No records found for pincode ${code}.` });
    }

    const isBangalore = BANGALORE_PINCODE_PATTERN.test(code);

    const areas = result.PostOffice.map((po) => ({
      name: po.Name,
      branchType: po.BranchType,
      district: po.District,
      state: po.State,
      division: po.Division,
    }));

    res.json({
      pincode: code,
      isBangalore,
      areaCount: areas.length,
      areas,
    });
  } catch (err) {
    console.error("Pincode lookup failed:", err.message);
    res.status(502).json({ error: "Failed to fetch pincode data from upstream API." });
  }
});

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Bangalore Pincode Explorer backend running on port ${PORT}`);
});
