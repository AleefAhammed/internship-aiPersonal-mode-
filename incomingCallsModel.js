import mongoose from "mongoose";

const incomingCallsModel = new mongoose.Schema({


    contactId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "contact"
    },
    callerName: String,
    phonNUmber: String,
    date: Date,
    time: String,
    callDuration: String,
    Status: {

        type: String,
        default: "",
        enum: []
    },
    notes: String,
    transcription: String,
    transcriptionAudio: String,
    priority: String,
    followupRequired: Boolean,
    floowupDate: Date,
    extreactedTasks: [{
        type: String
    }],
    aiSummery: String,
}, { timestamps: true });

const IncomingCalls = mongoose.model("incomingCalls", incomingCallsModel);
export default IncomingCalls;