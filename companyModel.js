import mongoose, { Schema } from "mongoose";

const companySchema = new mongoose.Schema({

    companyName: String,
    industryType: String,
    address: String,
    mainContactId: {

        type: mongoose.Schema.Types.ObjectId,
        ref: 'contact'
    },
    notes: {
        type: String,
        maxLength: [400, "Notes cannot exceed 400 characters"]
    },
    status: {
        type: String,
        default: "",
        enum: [

        ]
    },
    companyWebsite: String,
    employees: [{

        type: String
    }]
}, { timestamps: true })

const Company = mongoose.model("company", companySchema);
export default Company;