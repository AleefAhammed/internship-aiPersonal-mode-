import mongoose from "mongoose";

const outgoingCallsModels = new mongoose.Schema({

    contactId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "contact"
    },
    contactName: String,
    phonNUmber: String,
    date: Date,
    time: String,
    callDuration: String,
    Status: {

        type: String,
        default: "",
        enum: []
    },
    purpose: String,
    notes: String,
    outcome: String,
    followupRequired: Boolean,
    followupDate: Date,
    extreactedTasks: [{
        type: String
    }],
    aiSummery: String,
}, { timestamps: String });

const OutgoingCalls = mongoose.model("outgoingCalls", outgoingCallsModels);

export default OutgoingCalls;
