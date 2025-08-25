import mongoose from "mongoose";

const taskModel = new mongoose.Schema({

    title: String,
    description: String,
    priority: String,
    status: {

        type: String,
        default: "",
        enum: []
    },
    dueDate: {

        type: Date
    },
    labels: [{

        type: String
    }],
    sourceType: String,
    sourceId: String,
    contactId: {

        type: mongoose.Schema.Types.ObjectId,
        ref: "contact"
    },
    companyId: {

        type: mongoose.Schema.Types.ObjectId,
        ref: "company"
    },
    assignedTo: String,
    estimatedTime: String,
    actualTime: String,
    completionDate: {

        type: Date
    },
    category: [{

        type: String
    }],
    isDone: Boolean,
    aiProcessId: String,
    relatedDocuments: [{

        type: String
    }],
    reminders: [{

        type: String
    }],
    tags: [{

        type: String
    }],
    notes: {

        type: String,
    }
}, { timestamps: true })

const Task = mongoose.model("task", taskModel);
export default Task;