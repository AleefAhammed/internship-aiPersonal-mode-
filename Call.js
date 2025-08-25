import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const callSchema = new mongoose.Schema(
  {
    fileId: { type: String, unique: true },
    clientPhoneNumber: String,
    date: String,
    time: String,
    filename: String,
    downloaded: { type: Boolean, default: false },
    transcriptionStatus: {
      type: String,
      enum: ["pending", "in_progress", "completed", "failed"],
      default: "pending",
    },
    transcriptionText: { type: String }, // To store the transcribed text
    transcriptionJobDispatched: { type: Boolean, default: false },
    transcriptDriveFileId: { type: String }, // Google Drive file ID of the transcript
    transcriptionError: { type: String }, // Error message if transcription fails
    // to track call flow
    status: {
      type: String,
      enum: [
        "drive",
        "transcribe",
        "form",
        "whatsapp",
        "pricing",
        "approval",
      ],
      default: "call",
    },
  },
  { timestamps: true }
);

// Add pagination plugin
callSchema.plugin(mongoosePaginate);

export default mongoose.model("Call", callSchema);
