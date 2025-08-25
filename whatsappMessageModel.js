import mongoose from "mongoose";

const whatsappMessageModel = new mongoose.Schema({

    threadId: String,
    content: String,
    sender: String,
    timestamps: Date,
    messageType: String,
    isIncoming: Boolean,
    isRead: Boolean,
    mediaUrl: [{
        type: String
    }],
    fileName: String,
    fileSize: String,
    locaton: String,
    messageReply: String,
    isForwarded: Boolean,
    Mentions: [{

        type: String
    }],
    extractedTasks: [{

        type: String
    }],
    extreactedContacts: [{

        type: String
    }],
    aiSummery: String,
    
}, { timestamps: true });

const WhatsappMessages = mongoose.model("whatsappModel", whatsappMessageModel);
export default WhatsappMessages;