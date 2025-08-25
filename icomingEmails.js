import mongoose from "mongoose";

const incomingEmailsModel = new mongoose.Schema({

    email: {
        type: String,
        required: true
    },
    senderDetails: {

        senderName: String,
        senderId: mongoose.Schema.Types.ObjectId,
        ref: "contact"
    },
    emailSubject: String,
    emailBody: String,
    aiEmailSummery: String,
    priority: String,
    emailAttachment: [{

        type: String
        // links of the attched files (images,docs, etc.. one or more.)
    }],
    threadID: String,
    isRead: Boolean,
    isImportant: Boolean,
    labels: [{

        type: String
    }],
    extractedTasks: [{

        type: String
    }],
    extractedContacts: [{

        type: String
    }],
    cc: [{

        type: String
        // carbon copy
    }],
    gmailMessage: String

}, { timestamps: true })

const InconingEmail = mongoose.model("incomingEmail", incomingEmailsModel);
export default InconingEmail;