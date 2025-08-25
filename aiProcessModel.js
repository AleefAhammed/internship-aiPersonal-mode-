import mongoose from "mongoose";

const aiProcessModel = new mongoose.Schema({

    date: Date,
    dueDate: Date,
    actionPerformed: String,
    actionId: String,
    contactInvolvedId: {

        type: mongoose.Schema.Types.ObjectId,
        ref: "contacts"
    },
    status: {

        type: String,
        default: "",
        enum: []
    },
    notes: String,
    preProcessId: String,
    priority: String,
    estimatedTime: String,
    actualTime: String,
    category: [{

        type: String
    }],
    tags: [{

        type: String
    }]

}, { timestamps: true });