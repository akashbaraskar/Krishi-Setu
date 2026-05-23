import express from "express";
import crypto from "crypto";
import Razorpay from "razorpay";
import dotenv from "dotenv";

import Payment from "../models/Payment.js";
import CropBid from "../models/CropBid.js";
import TenderBid from "../models/TenderBid.js";

dotenv.config();

const router = express.Router();


// ================== ENV CHECK ==================
console.log("RAZORPAY_KEY_ID:", process.env.RAZORPAY_KEY_ID);
console.log(
  "RAZORPAY_KEY_SECRET:",
  process.env.RAZORPAY_KEY_SECRET ? "Loaded ✅" : "Missing ❌"
);

if (
  !process.env.RAZORPAY_KEY_ID ||
  !process.env.RAZORPAY_KEY_SECRET
) {
  console.error("❌ Razorpay keys missing in .env file");
}


// ================== RAZORPAY INSTANCE ==================
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});


// ================== CREATE ORDER ==================
router.post("/create-order", async (req, res) => {
  try {
    console.log("📥 REQUEST BODY:", req.body);

    const {
      bidId,
      bidType,
      payerEmail,
      payeeEmail,
      payerName,
      payeeName,
      amount,
      itemName,
      tenderNo,
    } = req.body;

    // ================== VALIDATION ==================
    if (
      !bidId ||
      !bidType ||
      !payerEmail ||
      !payeeEmail ||
      !amount
    ) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields",
      });
    }

    if (!["crop", "tender"].includes(bidType)) {
      return res.status(400).json({
        success: false,
        error: "Invalid bidType",
      });
    }

    // ================== FETCH BID ==================
    let bid;

    if (bidType === "crop") {
      bid = await CropBid.findById(bidId);
    } else {
      bid = await TenderBid.findById(bidId);
    }

    if (!bid) {
      return res.status(404).json({
        success: false,
        error: "Bid not found",
      });
    }

    // ================== APPROVAL CHECK ==================
    if (bid.isApproved !== true) {
      return res.status(403).json({
        success: false,
        error: "Bid is not approved",
      });
    }

    // ================== BID AMOUNT ==================
    const bidAmount =
      bidType === "crop"
        ? Number(bid.bidAmount)
        : Number(bid.bidingAmount);

    console.log("💰 BID AMOUNT:", bidAmount);

    if (!bidAmount || isNaN(bidAmount)) {
      return res.status(400).json({
        success: false,
        error: "Invalid bid amount",
      });
    }

    // ================== AMOUNT VALIDATION ==================
    if (parseFloat(amount) !== parseFloat(bidAmount)) {
      return res.status(400).json({
        success: false,
        error: `Amount mismatch. Expected ${bidAmount}`,
      });
    }

    // ================== CREATE RAZORPAY ORDER ==================
    const options = {
      amount: Math.round(bidAmount * 100), // paise
      currency: "INR",
      receipt: `rcpt_${Date.now()}`,
    };

    console.log("📦 ORDER OPTIONS:", options);

    const order = await razorpay.orders.create(options);

    console.log("✅ ORDER CREATED:", order.id);

    // ================== SAVE PAYMENT ==================
    const payment = await Payment.create({
      bidId,
      bidType,
      payerEmail,
      payeeEmail,
      payerName,
      payeeName,
      amount: bidAmount,
      itemName,
      tenderNo,
      razorpayOrderId: order.id,
      status: "pending",
    });

    // ================== RESPONSE ==================
    return res.status(200).json({
      success: true,
      message: "Order created successfully",
      order,
      payment,
    });

  } catch (err) {
    console.error("❌ CREATE ORDER ERROR:");
    console.error(err);

    return res.status(500).json({
      success: false,
      error: err.message || "Internal Server Error",
    });
  }
});


// ================== VERIFY PAYMENT ==================
router.post("/verify", async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    // ================== VALIDATION ==================
    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        error: "Missing payment details",
      });
    }

    // ================== SIGNATURE VERIFY ==================
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        error: "Invalid payment signature",
      });
    }

    // ================== FIND PAYMENT ==================
    const payment = await Payment.findOne({
      razorpayOrderId: razorpay_order_id,
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        error: "Payment record not found",
      });
    }

    // ================== UPDATE PAYMENT ==================
    payment.status = "completed";
    payment.razorpayPaymentId = razorpay_payment_id;
    payment.razorpaySignature = razorpay_signature;
    payment.paidAt = new Date();

    await payment.save();

    console.log("✅ PAYMENT VERIFIED");

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      payment,
    });

  } catch (err) {
    console.error("❌ VERIFY ERROR:");
    console.error(err);

    return res.status(500).json({
      success: false,
      error: err.message || "Verification failed",
    });
  }
});


// ================== GET USER PAYMENTS ==================
router.get("/my/:email", async (req, res) => {
  try {
    const email = req.params.email.toLowerCase();

    const payments = await Payment.find({
      $or: [
        { payerEmail: email },
        { payeeEmail: email },
      ],
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      payments,
    });

  } catch (err) {
    console.error("❌ GET PAYMENTS ERROR:");
    console.error(err);

    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

export default router;