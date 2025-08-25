import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({

    name: String,
    email: String,
    phoneNumber: String,
    conpanyId: String,
    status: {

        type: String,
        default: "",
        enum: [

        ]
    },
    notes: {
        type: String,
        maxLength: [400, "Notes cannot exceed 400 characters"]
    },
    isHighlited: Boolean,
    priority: String,
    tags: [{
        type: String
    }],
    source: String,
    interactionCount: Number,
    relatedTasks: [{
        type: String
    }]

    // creation
}, { timestamps: true })

const Contact = mongoose.model("contact", contactSchema)
export default Contact;