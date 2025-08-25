import mongoose from "mongoose";

const scheduleModel = new mongoose.Schema({

    date: Date,
    time: String,
    location: String,
    description: String,
    attendess: [{

        type: String
    }],
    duration: String,
    type: String,
    status: {

        type: String,
        default: "",
        enum: []
    },
    priority: String,
    isRecruting: Boolean,
    recurrencePatter: String,
    reminders: [{

        type: String
    }],
    contactId: {

        type: mongoose.Schema.Types.ObjectId,
        ref: "contact"
    },
    companyId: {

        type: mongoose.Schema.Types.ObjectId,
        ref: "company"
    },
    meetingLing: String,
    notes: String,
    calenderEvent: Date

}, { timestamps: true })

const Schedules = mongoose.model("schedules", scheduleModel);
export default Schedules;