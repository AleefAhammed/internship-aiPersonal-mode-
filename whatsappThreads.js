import mongoose from "mongoose";

const whatsappThreadModel = new mongoose.Schema({

    contactId: {

        type: mongoose.Schema.Types.ObjectId,
        ref: "contact"
    },
    contactName: String,
    phonerNumber: String,
    lastMessage: String,
    lastMessageDate: Date,
    MessageCount: Number,
    isGroup: Boolean,
    groupParticipants: [{

        type: String
    }],
    unreadCount: Number,
    isPinned: Boolean,
    isMuted: Boolean,
    Status: {

        type: String,
        default: "",
        enum: []
    },
    notes: String,
    extractedTasks: [{

        type: String
    }],
    extracedCOntacts: [{

        type: String
    }],
    aiSummery: String

}, { timestamps: true });

const WhatsAppThread = mongoose.model("whatsappThread", whatsappThreadModel);
export default WhatsAppThread;