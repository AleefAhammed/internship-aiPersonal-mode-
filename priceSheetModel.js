import mongoose from "mongoose";

const priceSheetSchema = new mongoose.Schema({

    priceSheetId: { type: String, required: true, unique: true },
    priceSheetUrl: { type: String, required: true },
    priceSheetEditUrl: { type: String, required: true },
    status: {
        type: String,
        enum: [

            "pending", // Awaiting for price sheet generation.
            "generated", // Price sheet has been created and is ready for manager approval.
            "approved", // Manager has reviewed and approved the Price sheet.
            "client_sent", // The approved price sheet has been sent to the client.
            "client_approved", // The client has submitted their response.
            "client_rejected", // The client has submitted their response as rejected.
        ],
        default: "pending",
    },
    priceSheetCreatedFor: {

        type: mongoose.Schema.Types.ObjectId,
        ref: 'Client'
    },
    approvedAt: { type: Date },
}, { timestamps: true })

const PriceSheet = mongoose.model("priceSheet", priceSheetSchema);
export default PriceSheet;