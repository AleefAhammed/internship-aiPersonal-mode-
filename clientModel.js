import mongoose from "mongoose";

const clientSchema = new mongoose.Schema({

    clientName: String,
    clientContactNumber: String,
    formStatus: {

        type: String,
        enum: [

            "received",
            "approved",
            "rejected",
        ],
        default: "received",
    },
    priceSheetStatus: {

        type: String,
        default: "received",
        enum: [

            "received",
            "approved",
            "rejected",
        ]
    },
    clientAge: String,
    clientAddress: String,
    googleFormUrls: [
        {
            type: String,
        }
    ],
    googlePriceSheet: [
        {
            type: String
        }
    ],
    clientEmailId: {

        type: String,
        unique: true
    }
}, { timestamps: true })

const Client = mongoose.model("Client", clientSchema);
export default Client;