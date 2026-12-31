
const mongoose = require("mongoose");

const rsvpResponseSchema = new mongoose.Schema(
  {
    registration_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Registration",
      required: true,
    },

    response: {
      type: String,
      enum: ["accepted", "declined", "maybe"],
      default: "maybe",
      required: true,
    },

    response_date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const RSVPResponse = mongoose.model(
  "RSVPResponse",
  rsvpResponseSchema
);

module.exports = RSVPResponse;
