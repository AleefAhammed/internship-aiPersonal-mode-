import mongoose from "mongoose";

const FormSchema = new mongoose.Schema({
  formId: { type: String, required: true, unique: true },
  formUrl: { type: String, required: true },
  editFormUrl: { type: String, required: true },
  responseSheetId: { type: String },
  managerChatId: { type: String },
  status: {
    type: String,
    enum: [
      "pending", // Awaiting transcription and form generation.
      "generated", // Form has been created and is ready for manager approval.
      "approved", // Manager has reviewed and approved the form.
      "client_sent", // The approved form has been sent to the client.
      "client_responded", // The client has submitted their response.
      "client_rejected", // The client has submitted their response as rejected.
    ],
    default: "pending",
  },
  whatsappStatus: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  approvedAt: { type: Date },
});

FormSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

const Form = mongoose.model("Form", FormSchema);
export default Form;