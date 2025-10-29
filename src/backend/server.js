// import dotenv from "dotenv";
// dotenv.config();

// import express from "express";
// import cors from "cors";
// import twilio from "twilio";
// import otpGenerator from "otp-generator";

// const app = express();
// app.use(cors());
// app.use(express.json());

// const otpStore = new Map();

// const client = twilio(
//   process.env.TWILIO_ACCOUNT_SID,
//   process.env.TWILIO_AUTH_TOKEN
// );

// // Send OTP
// app.post("/api/send-otp", async (req, res) => {
//   const { phoneNumber } = req.body;

//   const otp = otpGenerator.generate(6, {
//     digits: true,
//     alphabets: false,
//     upperCase: false,
//     specialChars: false,
//   });

//   try {
//     await client.messages.create({
//       body: `Your OTP is ${otp}`,
//       from: process.env.TWILIO_PHONE_NUMBER,
//       to: `+91${phoneNumber}`, // Change to match region
//     });

//     otpStore.set(phoneNumber, otp);
//     setTimeout(() => otpStore.delete(phoneNumber), 5 * 60 * 1000);

//     res.status(200).json({ message: "OTP sent" });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Failed to send OTP" });
//   }
// });

// // Verify OTP
// app.post("/api/verify-otp", (req, res) => {
//   const { phoneNumber, otp } = req.body;
//   const storedOtp = otpStore.get(phoneNumber);

//   if (storedOtp === otp) {
//     otpStore.delete(phoneNumber);
//     res.status(200).json({ message: "OTP verified" });
//   } else {
//     res.status(400).json({ message: "Invalid OTP" });
//   }
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import twilio from "twilio";
import otpGenerator from "otp-generator";

// ✅ Load environment variables
dotenv.config();

// ✅ Debug log to confirm environment variables are loaded
console.log("✅ ENV Loaded:");
console.log("SID:", process.env.TWILIO_ACCOUNT_SID);
console.log("TOKEN:", process.env.TWILIO_AUTH_TOKEN);
console.log("FROM:", process.env.TWILIO_PHONE_NUMBER);

// ✅ Validate required environment variables
const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER, PORT } =
  process.env;

if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_PHONE_NUMBER) {
  console.error("❌ Missing Twilio config in .env");
  process.exit(1);
}

// ✅ Initialize Express app
const app = express();
app.use(cors());
app.use(express.json());

// ✅ Health check route
app.get("/", (req, res) => {
  res.send("✅ OTP backend is running!");
});

// ✅ Initialize Twilio client
const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);

// ✅ In-memory OTP store
const otpStore = new Map();

/**
 * POST /api/send-otp
 */
app.post("/api/send-otp", async (req, res) => {
  const { phoneNumber } = req.body;

  if (!phoneNumber) {
    return res.status(400).json({ message: "Phone number is required" });
  }

  // ✅ Generate OTP
  const otp = otpGenerator.generate(6, {
    digits: true,
    alphabets: false,
    upperCase: false,
    specialChars: false,
  });

  try {
    // ✅ Send OTP via Twilio SMS
    await client.messages.create({
      body: `Your OTP is: ${otp}`,
      from: TWILIO_PHONE_NUMBER,
      to: `+91${phoneNumber}`,
    });

    otpStore.set(phoneNumber, otp);
    setTimeout(() => otpStore.delete(phoneNumber), 5 * 60 * 1000); // 5 mins expiry

    console.log(`✅ OTP sent to ${phoneNumber}: ${otp}`);
    res.status(200).json({ message: "OTP sent successfully" });
  } catch (error) {
    console.error("❌ Failed to send OTP:", error.message);
    res
      .status(500)
      .json({ message: "Failed to send OTP", error: error.message });
  }
});

/**
 * POST /api/verify-otp
 */
app.post("/api/verify-otp", (req, res) => {
  const { phoneNumber, otp } = req.body;
  const storedOtp = otpStore.get(phoneNumber);

  if (!storedOtp) {
    return res.status(400).json({ message: "OTP expired or not sent" });
  }

  if (storedOtp === otp) {
    otpStore.delete(phoneNumber);
    return res.status(200).json({ message: "OTP verified successfully" });
  } else {
    return res.status(400).json({ message: "Invalid OTP" });
  }
});

// ✅ Start server
const serverPort = PORT || 5000;
app.listen(serverPort, () => {
  console.log(`🚀 Server is running on http://localhost:${serverPort}`);
});
