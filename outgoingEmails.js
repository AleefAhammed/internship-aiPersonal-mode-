import mongoose from "mongoose";

const outgoingEmialsModel = new mongoose.Schema({

    to: [{

        //sender email
        type: String
    }],
    cc: [{

        // carbon copy
        type: String
    }],
    bcc: [{

        // blind carbon copy
        type: String
    }],
    emailSubject: String,
    emailBody: String,
    emailAttachments: [{

        type: String
        // links of the attched files (images,docs, etc.. one or more.)
    }],
    senderId: {

        type: mongoose.Schema.Types.ObjectId,
        ref: "contact"
    },
    threadId: String,
    status: {

        type: String,
        default: "",
        enum: []
    },
    scheduledDate: {
        type: Date
    },
    gmailMessage: String,
    gmailDraftId: String,
    template: String,
    isAiGenerated: Boolean,
    aiTone: String,
    confidence: String

}, { timestamps: true })

const OutgoingMail = mongoose.model("outgoingMail", outgoingEmialsModel);
export default OutgoingMail;