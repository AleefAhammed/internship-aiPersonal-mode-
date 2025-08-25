import mongoose from "mongoose";

const documentModel = new mongoose.Schema({

    title: String,
    type: String,
    fileName: String,
    fileSize: String,
    mimeType: String,
    url: String,
    deiveFileId: String,
    ContactId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "contact"
    },
    comapnyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "company"
    },
    status: {

        type: String,
        default: "",
        enum: []
    },
    tags: [{

        type: String
    }],
    description: String,
    version: String,
    accessLevel: String,
    createdBy: String,
    lastModifieBy: String,
    notes: String,
}, { timestamps: true });

const Document = mongoose.model("document", documentModel);
export default Document;