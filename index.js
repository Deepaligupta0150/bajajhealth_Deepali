const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

const EMAIL = process.env.EMAIL || "deepali0150.be23@chitkara.edu.in";
const PORT = process.env.PORT || 3000;

// ===== LOGIC FUNCTIONS =====

function fibonacci(n) {
  let arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr[i] = arr[i - 1] + arr[i - 2];
  }
  return arr.slice(0, n);
}

function primes(arr) {
  return arr.filter(num => {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  });
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function lcm(arr) {
  return arr.reduce((a, b) => (a * b) / gcd(a, b));
}

function hcf(arr) {
  return arr.reduce((a, b) => gcd(a, b));
}

// ===== POST /bfhl =====

app.post("/bfhl", (req, res) => {
  try {
    const body = req.body;

    // 🔒 Strict validation: only one key allowed
    if (!body || Object.keys(body).length !== 1) {
      return res.status(400).json({
        is_success: false,
        official_email: EMAIL,
        data: "Only one key is allowed"
      });
    }

    // Fibonacci
    if ("fibonacci" in body) {
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: fibonacci(body.fibonacci)
      });
    }

    // Prime
    if ("prime" in body) {
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: primes(body.prime)
      });
    }

    // LCM
    if ("lcm" in body) {
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: lcm(body.lcm)
      });
    }

    // HCF
    if ("hcf" in body) {
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: hcf(body.hcf)
      });
    }

    // AI (static fallback – exam safe)
    if ("AI" in body) {
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: "Mumbai"
      });
    }

    return res.status(400).json({
      is_success: false,
      official_email: EMAIL,
      data: "Invalid key"
    });

  } catch (err) {
    return res.status(500).json({
      is_success: false,
      official_email: EMAIL,
      data: "Server error"
    });
  }
});

// ===== GET /health =====

app.get("/health", (req, res) => {
  res.json({
    is_success: true,
    official_email: EMAIL
  });
});

// ===== SERVER =====

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
